// Dependency-free validation for review state and append-only history.
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const iso=t=>typeof t==="string"&&Number.isFinite(Date.parse(t))&&new Date(t).toISOString()===t;
function validate(state,history){
 check(Array.isArray(state.concepts)&&Array.isArray(history)&&!("history" in state),"Invalid data structure");
 check(Number.isFinite(state.target_retention)&&state.target_retention>0&&state.target_retention<1,"Invalid retention");
 if(state.schema===2||state.schema===3){
  check(state.sources&&typeof state.sources==="object"&&!Array.isArray(state.sources),"Invalid sources");
  const paths=new Set();
  for(const [key,src] of Object.entries(state.sources)){
   check(key.length&&src&&typeof src.path==="string"&&src.path.endsWith("/index.html")&&!paths.has(src.path),"Invalid source");paths.add(src.path);
  }
  for(const c of state.concepts){
   const refs=state.schema===3?c.sources:[{document:c.source,section:c.section}];
   check(Array.isArray(refs)&&(refs.length>0||c.retired===true),"Active concept requires sources");
   if(state.schema===3)check(!("source" in c)&&!("section" in c),"Legacy concept source fields");
   const seen=new Set();
   for(const ref of refs){
    check(ref&&typeof ref.document==="string"&&Object.hasOwn(state.sources,ref.document)&&typeof ref.section==="string"&&ref.section.length,"Invalid concept source or section");
    const key=JSON.stringify([ref.document,ref.section]);check(!seen.has(key),"Duplicate concept source");seen.add(key);
   }
  }
 }else check(state.schema===1||state.schema===undefined,"Unsupported schema");
 const ids=new Set(),latest=new Map();
 for(const c of state.concepts){check(typeof c.id==="string"&&c.id.length&&!ids.has(c.id),"Invalid or duplicate concept ID");check(!("retired" in c)||typeof c.retired==="boolean","Invalid retired flag");ids.add(c.id);}
 for(const h of history){
  check(ids.has(h.id)&&[1,2,3,4].includes(h.rating)&&iso(h.at)&&iso(h.due)&&h.due>h.at&&Number.isFinite(h.d)&&h.d>=1&&h.d<=10&&Number.isFinite(h.s)&&h.s>0,"Invalid history entry");
  check(!latest.has(h.id)||latest.get(h.id).at<h.at,"Non-increasing review time");
  latest.set(h.id,h);
 }
 for(const c of state.concepts){
  const h=latest.get(c.id);
  if(!h)check([c.d,c.s,c.last,c.due].every(v=>v===null),"Uninitialized concept has state");
  else check(c.d===h.d&&c.s===h.s&&c.last===h.at&&c.due===h.due,"State/history mismatch: "+c.id);
 }
 return true;
}
function validateUpdate(before,oldHistory,after,newHistory,record){
 validate(before,oldHistory);validate(after,newHistory);
 check(newHistory.length===oldHistory.length+1&&equal(newHistory.slice(0,-1),oldHistory),"History must append exactly one entry");
 const entry=newHistory[newHistory.length-1];
 const expected=record(before,entry.id,entry.rating,entry.at);
 check(equal(expected.state,after)&&equal(expected.entry,entry),"Unexpected scheduler result or state change");
 return true;
}
if(typeof module!=="undefined")module.exports={validate,validateUpdate};
