async function run(input){
 function check(ok){if(!ok)throw Error('Sprawdź dane wejściowe według example.json')}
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
 return lines(settings.map(x=>str(x.name)+' · '+(x.before==null||x.after==null?'brak odczytu':str(x.before)===str(x.after)?'bez zmian':x.before+' → '+x.after+' · sprawdź')))
}
 const out=compute(input)
 check(typeof out==='string'&&out.length>0&&out.length<=60000)
 return out
}
