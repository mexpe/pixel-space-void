import {random,stellarClass} from './universe.js';
export const CELL=120000;
export function sector(seed,ix,iy){let h=Math.imul(seed^ix,0x85ebca6b)^Math.imul(iy,0xc2b2ae35);h^=h>>>16;const r=random(h),out=[];if(ix===0&&iy===0)out.push({id:'0:0:home',seed,x:0,y:0,color:stellarClass(seed).color});const n=1+Math.floor(r()*3);for(let i=0;i<n;i++){let x=(ix+(i+.2+r()*.6)/3-.5)*CELL,y=(iy+r()*.7-.35)*CELL;if(Math.hypot(x,y)<30000)continue;let s=(r()*4294967296)>>>0;out.push({id:ix+':'+iy+':'+i,seed:s,x,y,color:stellarClass(s).color})}return out}
export function nearby(seed,x,y,rx,ry){const out=[];for(let i=Math.floor((x-rx)/CELL+.5);i<=Math.floor((x+rx)/CELL+.5);i++)for(let j=Math.floor((y-ry)/CELL+.5);j<=Math.floor((y+ry)/CELL+.5);j++)out.push(...sector(seed,i,j));return out}
