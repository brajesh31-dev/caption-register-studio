export const DEFAULT=Object.freeze({plate:'register',selected:0,order:[0,1,2],points:[{x:25,y:30},{x:70,y:35},{x:48,y:76}]});
const IDS=['register','aperture','cascade'],clamp=v=>Number.isFinite(v)?Math.max(5,Math.min(95,Math.round(v))):50;
export function initial(plate){return {...DEFAULT,plate:IDS.includes(plate)?plate:DEFAULT.plate,order:[...DEFAULT.order],points:DEFAULT.points.map(p=>({...p}))}}
export function select(s,id){return Number.isInteger(id)&&id>=0&&id<3?{...s,selected:id}:s}
export function move(s,key,value){if(!['x','y'].includes(key))return s;return {...s,points:s.points.map((p,i)=>i===s.selected?{...p,[key]:clamp(value)}:p)}}
export function shift(s,delta){if(![-1,1].includes(delta))return s;const order=[...s.order],i=order.indexOf(s.selected),j=i+delta;if(j<0||j>=3)return s;[order[i],order[j]]=[order[j],order[i]];return {...s,order}}
export function overlaps(s){const pairs=[];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){const a=s.points[i],b=s.points[j];if((a.x-b.x)**2+(a.y-b.y)**2<100)pairs.push([i,j])}return pairs}
