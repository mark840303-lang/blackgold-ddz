import {randomInt} from 'node:crypto';
export const rank = id => id===52?16:id===53?17:3+Math.floor(id/4);
export const sorted = cards => [...cards].sort((a,b)=>rank(a)-rank(b)||a-b);
export function deck(){const a=Array.from({length:54},(_,i)=>i);for(let i=53;i>0;i--){const j=randomInt(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const consecutive=a=>a.length>0&&a.at(-1)<=14&&a.every((x,i)=>!i||x===a[i-1]+1);
export function classify(cards){
 if(!Array.isArray(cards)||!cards.length||new Set(cards).size!==cards.length||cards.some(c=>!Number.isInteger(c)||c<0||c>53))return null;
 const counts=new Map();for(const c of cards){const r=rank(c);counts.set(r,(counts.get(r)||0)+1)}
 const n=cards.length,rs=[...counts.keys()].sort((a,b)=>a-b),of=k=>rs.filter(r=>counts.get(r)===k),one=of(1),two=of(2),three=of(3),four=of(4),mk=(type,main,len=1)=>({type,main,len,n});
 if(n===2&&rs[0]===16&&rs[1]===17)return mk('rocket',17);
 if(rs.length===1)return mk(['','single','pair','triple','bomb'][n],rs[0]);
 if(n===4&&three.length===1)return mk('tripleSingle',three[0]);
 if(n===5&&three.length===1&&two.length===1)return mk('triplePair',three[0]);
 if(n>=5&&one.length===n&&consecutive(rs))return mk('straight',rs.at(-1),n);
 if(n>=6&&two.length*2===n&&consecutive(rs))return mk('pairStraight',rs.at(-1),two.length);
 if(n>=6&&three.length*3===n&&consecutive(rs))return mk('plane',rs.at(-1),three.length);
 for(const [size,type] of [[4,'planeSingle'],[5,'planePair']]){
  const k=n/size;if(!Number.isInteger(k)||k<2)continue;
  for(let start=14-k+1;start>=3;start--){const body=Array.from({length:k},(_,i)=>start+i);if(!body.every(r=>counts.get(r)===3))continue;const rest=rs.filter(r=>!body.includes(r));if(size===4&&rest.reduce((s,r)=>s+counts.get(r),0)===k)return mk(type,body.at(-1),k);if(size===5&&rest.length===k&&rest.every(r=>counts.get(r)===2))return mk(type,body.at(-1),k);}
 }
 if(n===6&&four.length===1)return mk('fourSingles',four[0]);
 if(n===8&&four.length===1&&two.length===2)return mk('fourPairs',four[0]);
 return null;
}
export function beats(a,b){if(!a)return false;if(!b)return true;if(b.type==='rocket')return false;if(a.type==='rocket')return true;if(a.type==='bomb'&&b.type!=='bomb')return true;return a.type===b.type&&a.n===b.n&&a.len===b.len&&a.main>b.main}
export function hint(hand,previous){if(!previous)return sorted(hand).slice(0,1);const groups=new Map();for(const c of sorted(hand)){const r=rank(c);if(!groups.has(r))groups.set(r,[]);groups.get(r).push(c)}const g=[...groups.values()];let best=null,bestVal=Infinity;
 const sizes=[...new Set([previous.n,4,2])];for(const size of sizes){if(size>hand.length)continue;function walk(i,left,arr){if(left===0){const t=classify(arr);if(beats(t,previous)){const val=(t.type==='rocket'?2000:t.type==='bomb'&&previous.type!=='bomb'?1000:0)+t.main;if(val<bestVal){bestVal=val;best=[...arr]}}return}if(i===g.length||left<0)return;let remaining=0;for(let j=i;j<g.length;j++)remaining+=g[j].length;if(remaining<left)return;for(let k=0;k<=Math.min(left,g[i].length);k++)walk(i+1,left-k,arr.concat(g[i].slice(0,k)))}walk(0,size,[])}return best||[]}
