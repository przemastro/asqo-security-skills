async function run(input){
  function check(ok){if(!ok)throw Error('Check the authorization scope and the input format in example.json.')}
  function list(v){check(Array.isArray(v)&&v.length<=200);return v}
  function alias(v){check(typeof v==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(v));return v}
  function day(v){
    check(typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v)
    return v
  }
  function state(v){check(['ok','partial','error'].includes(v));return v}
  check(input?.own===true&&JSON.stringify(input).length<=60000)
  const date=day(input.checkedAt)
  const levels=['critical','high','medium','low','unknown']
  const labels=['critical','high','medium','low','unknown']
  const kinds={account:'account',device:'device',agent:'agent'}
  const status=state(input.status)
  if(status==='error')return date+' · Alert source error. No assessment.'
  const events=new Map()
  for(const item of list(input.alerts)){
    const id=alias(item?.id),rank=levels.indexOf(item.severity)
    const trace=item.trace==null?null:alias(item.trace)
    check(typeof item.kind==='string'&&Object.hasOwn(kinds,item.kind)&&rank>=0)
    const prior=events.get(id)
    if(prior)check(prior.kind===item.kind&&prior.trace===trace)
    events.set(id,{index:prior?.index||events.size+1,kind:item.kind,trace,rank:Math.min(rank,prior?.rank??rank)})
  }
  const ordered=[...events.values()].sort((a,b)=>a.rank-b.rank)
  const lines=[date+' · Unique alerts '+events.size]
  if(status==='partial')lines.push('Partial results. Check source availability.')
  if(!events.size)lines.push('No alerts in the supplied sample. Other events remain unassessed.')

  if(events.size){
    lines.push('Plan for approval. No action has been taken.',
      '1. Review the alert in the trusted source dashboard and check whether you recognize the event.',
      '2. Review scope and recovery options before approving restrictions.')
    const proposals={
      account:'Verify who owns the session. If the incident is confirmed, consider revoking that session.',
      device:'Check device status in its management panel. If the incident is confirmed, consider restricting device access.',
      agent:'Compare the operation with the granted permissions. If a violation is confirmed, consider suspending access for this agent.'
    }
    for(const {index,kind,rank} of ordered){
      lines.push(['#'+index,kinds[kind],'severity '+labels[rank],proposals[kind]].join(' · '))
    }
    lines.push('3. Approve or reject each action separately. After a change, verify the result in the source dashboard.')
  }
  return lines.join('\n')
}
