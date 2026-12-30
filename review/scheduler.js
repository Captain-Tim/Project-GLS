// FSRS 6 core equations, daily scheduling adaptation. Not yet cross-checked entry by entry against the official package.
// Reference: https://github.com/open-spaced-repetition/py-fsrs/blob/56a949122ea7f5d1057224a78cd7c27086706ced/fsrs/scheduler.py
// No dependencies, fuzzing, or learning steps. No policy maximum interval.
const w=[.212,1.2931,2.3065,8.2956,6.4133,.8334,3.0194,.001,1.8722,.1666,.796,1.4835,.0614,.2629,1.6483,.6014,1.8729,.5425,.0912,.0658,.1542];
const DAY=86400000, f=.9**(-1/w[20])-1;
const clamp=d=>Math.min(10,Math.max(1,d)),init=r=>w[4]-Math.exp(w[5]*(r-1))+1;
function timestamp(t){const n=Date.parse(t);if(!Number.isFinite(n))throw Error("Invalid timestamp");return n;}
function retrievability(c,t){if(c.last==null||c.s==null)return null;return (1+f*Math.max(0,Math.floor((timestamp(t)-timestamp(c.last))/DAY))/c.s)**(-w[20]);}
function review(c,r,t,target=.95){
 if(![1,2,3,4].includes(r)||!(target>0&&target<1))throw Error("Invalid rating or target");
 const now=timestamp(t),days=c.last==null?null:Math.floor((now-timestamp(c.last))/DAY);
 if(days!==null&&days<0)throw Error("Review time precedes last review");
 let s,d;
 if(c.s==null&&c.d==null){s=w[r-1];d=clamp(init(r));}
 else{
 if(!Number.isFinite(c.s)||c.s<=0||!Number.isFinite(c.d)||c.d<1||c.d>10||days===null)throw Error("Invalid state");
 const R=retrievability(c,t);
 d=clamp(w[7]*init(4)+(1-w[7])*(c.d+(10-c.d)*(-w[6]*(r-3))/9));
 if(days<1){const a=Math.exp(w[17]*(r-3+w[18]))*c.s**(-w[19]);s=c.s*(r===1?a:Math.max(1,a));}
 else if(r===1){s=Math.min(w[11]*c.d**(-w[12])*((c.s+1)**w[13]-1)*Math.exp((1-R)*w[14]),c.s/Math.exp(w[17]*w[18]));}
 else{s=c.s*(1+Math.exp(w[8])*(11-c.d)*c.s**(-w[9])*(Math.exp((1-R)*w[10])-1)*(r===2?w[15]:1)*(r===4?w[16]:1));}
 }
 s=Math.max(.001,s);const interval=Math.max(1,Math.round(s/f*(target**(-1/w[20])-1)));
 return {...c,s,d,last:new Date(now).toISOString(),due:new Date(now+interval*DAY).toISOString()};
}
function queue(state,t){const now=timestamp(t);return state.concepts.filter(c=>c.retired!==true&&(c.due==null||timestamp(c.due)<=now)).map(c=>({...c,r:retrievability(c,t)})).sort((a,b)=>(a.r??-1)-(b.r??-1)||a.id.localeCompare(b.id));}
function record(state,id,r,t){const c=state.concepts.find(c=>c.id===id);if(!c)throw Error("Unknown concept");if(c.retired===true)throw Error("Retired concept");const next=review(c,r,t,state.target_retention);return {state:{...state,concepts:state.concepts.map(x=>x.id===id?next:x)},entry:{id,rating:r,at:next.last,d:next.d,s:next.s,due:next.due}};}
if(typeof module!=="undefined")module.exports={review,queue,record,retrievability};
