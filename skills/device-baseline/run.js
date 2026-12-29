async function run(input){
 function check(ok){if(!ok)throw Error('Check the input against example.json.')}
 function str(v){check(typeof v==='string'&&v.trim()&&v.length<=500&&!/[\r\n]/.test(v));return v.trim()}
 function num(v){check(Number.isFinite(v)&&v>=0&&v<=1e12);return v}
 function list(v){check(Array.isArray(v)&&v.length>0&&v.length<=1000);return v}
 function unique(v){check(new Set(v).size===v.length);return v}
 function date(v){check(/^\d{4}-\d{2}-\d{2}$/.test(str(v))&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v);return v}
 function lines(v){return v.join('\n')}
 check(input&&typeof input==='object'&&!Array.isArray(input)&&JSON.stringify(input).length<=60000)
 const compute=({approved,settings})=>{
 check(approved===true)
 unique(list(settings).map(x=>str(x.name)))
 return lines(settings.map((x,i)=>{
  const label=['USB','Wi-Fi','Bluetooth','Firewall','Screen lock','Encryption'].includes(x.name)?x.name:'Setting #'+(i+1)
  if(x.before==null||x.after==null)return label+' · reading unavailable'
  const a=str(x.before),b=str(x.after)
  const safe=value=>['on','off','enabled','disabled','yes','no'].includes(value)
  const state=a===b?'unchanged':safe(a)&&safe(b)?a+' → '+b+' · review':'changed · review'
  return label+' · '+state
 }))
}
 const out=compute(input)
 check(typeof out==='string'&&out.length>0&&out.length<=60000)
 return out
}
