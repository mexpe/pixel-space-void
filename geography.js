// Deterministic continuous regional fields, version 1.
export const fields=[['metals','Metalli'],['gas','Gas'],['ice','Ghiacci'],['silicates','Silicati'],['rare','Elementi rari'],['density','Densità potenziale'],['stellar','Indice popolazione stellare']];
function hash(seed,x,y,k){let h=Math.imul(x,374761393)^Math.imul(y,668265263)^Math.imul(k+1,1274126177)^seed;h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967295}
function noise(seed,x,y,k){let i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);let a=hash(seed,i,j,k),b=hash(seed,i+1,j,k),c=hash(seed,i,j+1,k),d=hash(seed,i+1,j+1,k);return (a+(b-a)*u)*(1-v)+(c+(d-c)*u)*v}
export function geography(seed,x,y,radius){let out={};for(let i=0;i<fields.length;i++){let a=x/radius,b=y/radius;out[fields[i][0]]=.7*noise(seed,a*4,b*4,i)+.3*noise(seed,a*12,b*12,i+20)}return out}
export function fieldColor(v){v=Math.max(0,Math.min(1,v));let stops=[[20,24,55],[36,94,153],[42,171,150],[246,218,100]],t=v*3,i=Math.min(2,Math.floor(t)),f=t-i;return 'rgb('+stops[i].map((n,j)=>Math.round(n+(stops[i+1][j]-n)*f)).join(',')+')'}
