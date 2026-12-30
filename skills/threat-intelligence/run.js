async function run(input){
  function check(ok){if(!ok)throw Error('Check the authorization scope and the input format in example.json.')}
  function list(v){check(Array.isArray(v)&&v.length<=200);return v}
  function alias(v){check(typeof v==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(v));return v}
  function day(v){
    check(typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v)
    return v
  }
  function domain(v){
    check(typeof v==='string'&&/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.[a-z]{2,24}$/.test(v))
    return 'https://'+v+'/'
  }
  function state(v){check(['ok','partial','error'].includes(v));return v}
  check(input?.own===true&&JSON.stringify(input).length<=60000)
  const date=day(input.checkedAt)
  function product(value){
    check(typeof value==='string'&&value.length<=64&&/^[\p{L}\d +_.-]+$/u.test(value)&&value.trim())
    return value.trim().replace(/ +/g,' ').toLowerCase()
  }
  const products=list(input.products).map(product)
  check(products.length>0&&new Set(products).size===products.length)
  const levels=['critical','high','medium','low','unknown']
  const labels=['critical','high','medium','low','unknown']
  const events=new Map()
  if(state(input.status)==='error')return date+' · Advisories unavailable. No assessment.'
  for(const item of list(input.advisories)){
    const index=products.indexOf(product(item?.product))
    const key=index+'/'+alias(item.id)
    const rank=levels.indexOf(item.severity)
    const url=domain(item.source)
    check(rank>=0&&day(item.published)<=date)
    if(index<0)continue
    const prior=events.get(key)
    const urls=prior?.urls||new Set()
    urls.add(url)
    events.set(key,{index,rank:Math.min(rank,prior?.rank??rank),published:prior&&prior.published>item.published?prior.published:item.published,urls})
  }
  const lines=[date+' · Matched by product name. Confirm the version with the vendor.']
  if(input.status==='partial')lines.push('Partial results from advisory sources.')
  if(!events.size)lines.push('No matches in the supplied advisories.')
  for(const row of [...events.values()].sort((a,b)=>a.rank-b.rank||b.published.localeCompare(a.published))){
    lines.push([input.products[row.index].trim(),row.published,'severity '+labels[row.rank],...row.urls].join(' · '))
  }
  return lines.join('\n')
}
