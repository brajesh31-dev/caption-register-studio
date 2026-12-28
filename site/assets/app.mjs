import {initial,select,move,shift,overlaps} from './model.mjs';
const $=s=>document.querySelector(s),menu=$('[data-menu]'),nav=$('[data-nav]');menu.hidden=false;menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.dataset.open=String(open)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.dataset.open==='true'){menu.setAttribute('aria-expanded','false');nav.dataset.open='false';menu.focus()}});
const bench=$('[data-bench]');
if(bench){
 const names={register:['Fold','Seal','Edge'],aperture:['Opening','Plane','Tab'],cascade:['Leaf A','Leaf B','Leaf C']};
 let state=initial(new URLSearchParams(location.search).get('plate'));
 const plate=$('#plate'),selection=$('#caption'),x=$('#x'),y=$('#y'),status=$('[data-status]'),stage=$('[data-plate-image]'),rows=[...document.querySelectorAll('[data-row]')],marks=[...document.querySelectorAll('[data-mark]')],list=$('[data-list]'),earlier=$('[data-earlier]'),later=$('[data-later]');
 function render(){
  plate.value=state.plate;selection.value=String(state.selected);x.value=String(state.points[state.selected].x);y.value=String(state.points[state.selected].y);$('[data-x-value]').textContent=x.value+'%';$('[data-y-value]').textContent=y.value+'%';
  stage.setAttribute('href',stage.dataset.base+state.plate+'.svg');
  const clash=overlaps(state),order=state.order;
  for(const [i,mark] of marks.entries()){const p=state.points[i];mark.setAttribute('transform','translate('+8*p.x+' '+6*p.y+')');mark.dataset.active=String(i===state.selected);mark.dataset.collision=String(clash.some(pair=>pair.includes(i)));mark.querySelector('text').textContent=String(order.indexOf(i)+1)}
  for(const [i,row] of rows.entries()){const p=state.points[i];row.querySelector('[data-row-number]').textContent=String(order.indexOf(i)+1).padStart(2,'0');row.querySelector('[data-row-name]').textContent=names[state.plate][i];row.querySelector('[data-row-coords]').textContent=p.x+'% / '+p.y+'%';row.dataset.active=String(i===state.selected);}
  for(const i of order)list.append(rows[i]);
  for(const [i,opt] of [...selection.options].entries())opt.textContent=names[state.plate][i];
  earlier.disabled=order.indexOf(state.selected)===0;later.disabled=order.indexOf(state.selected)===2;
  $('[data-summary]').textContent=names[state.plate][state.selected]+' / Caption '+(order.indexOf(state.selected)+1)+' / '+x.value+'% X · '+y.value+'% Y';
  $('[data-collisions]').textContent=clash.length?clash.length+' close pair'+(clash.length===1?'':'s')+' — move markers apart.':'No close pairs.';
 }
 function update(next,label){state=next;render();status.textContent=label}
 plate.addEventListener('input',()=>update(initial(plate.value),'Plate restored with its original captions.'));
 selection.addEventListener('input',()=>update(select(state,Number(selection.value)),'Caption selected.'));
 for(const [key,el] of [['x',x],['y',y]])el.addEventListener('input',()=>update(move(state,key,Number(el.value)),'Caption position updated.'));
 earlier.addEventListener('click',()=>update(shift(state,-1),'Caption moved earlier.'));
 later.addEventListener('click',()=>update(shift(state,1),'Caption moved later.'));
 $('[data-reset]').addEventListener('click',()=>update(initial(state.plate),'Current plate captions restored.'));
 render();bench.hidden=false;
}
