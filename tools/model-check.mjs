import assert from 'node:assert/strict';import {initial,select,move,shift,overlaps} from '../src/model.mjs';
let cases=0;
for(const plate of ['register','aperture','cascade'])for(let id=0;id<3;id++)for(let x=5;x<=95;x+=5)for(let y=5;y<=95;y+=5){
 const a=select(initial(plate),id),b=move(move(a,'x',x),'y',y);assert.deepEqual(b.points[id],{x,y});assert.deepEqual(a.points,initial().points);assert.equal(b.plate,plate);
 for(let i=0;i<3;i++)if(i!==id)assert.deepEqual(b.points[i],a.points[i]);const oracle=[];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(Math.hypot(b.points[i].x-b.points[j].x,b.points[i].y-b.points[j].y)<10)oracle.push([i,j]);assert.deepEqual(overlaps(b),oracle);cases++}
let s=select(initial(),1);s=shift(s,-1);assert.deepEqual(s.order,[1,0,2]);assert.deepEqual(s.points,initial().points);assert.equal(shift(s,-1),s);assert.deepEqual(shift(s,1).order,[0,1,2]);assert.deepEqual(move(move(s,'x',-999),'y',999).points[1],{x:5,y:95});assert.equal(initial('unknown').plate,'register');assert.equal(select(s,9),s);
console.log('PASS '+cases+' independent normalized position/overlap oracle cases, sequence/caption identity/bounds/reset.');
