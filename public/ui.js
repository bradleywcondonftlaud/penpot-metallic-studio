'use strict';
const $ = id => document.getElementById(id);
const familyColors = {Orchid:'#9A2F7A',Raspberry:'#CA134C',Vermilion:'#DD512E',Amber:'#F98423',Bronze:'#98653E',Gold:'#D4AF37',Silver:'#B9C0CA',"Salmon":"#FA8072","Deep Pink":"#FF1493","Green Yellow":"#ADFF2F","Lime Green":"#32CD32","Dark Green":"#006400","Olive":"#808000","Dark Cyan":"#008B8B","Aqua":"#00FFFF","Steel Blue":"#4682B4","Blue":"#0000FF","Yellow":"#FFFF00","Peach Puff":"#FFDAB9","Khaki":"#F0E68C","Thistle":"#D8BFD8","Dark Violet":"#9400D3",Spectrum:'linear-gradient(90deg,#9A2F7A,#F98423)'};
let catalog=[], family='Orchid', selected=new Set(), connected=false, pending=null, sequence=0;
const embedded=window.parent!==window;
function send(message){window.parent.postMessage(message,'*');}
function visible(){return family==='All'?catalog:catalog.filter(p=>p.family===family);}
function renderFamilies(){
 const el=$('families');el.replaceChildren();
 for(const f of ['All',...Object.keys(familyColors)]){
  const b=document.createElement('button');b.type='button';b.className='family';b.setAttribute('aria-pressed',String(f===family));
  if(f!=='All'){const dot=document.createElement('span');dot.className='dot';dot.style.background=familyColors[f];b.append(dot);}
  b.append(document.createTextNode(f));b.onclick=()=>{family=f;renderFamilies();renderGrid();};el.append(b);
 }
}
function renderGrid(){
 const grid=$('grid');grid.replaceChildren();
 for(const p of visible()){
  const b=document.createElement('button');b.type='button';b.className='preset';b.setAttribute('aria-pressed',String(selected.has(p.id)));b.setAttribute('aria-label',p.family+' '+p.name);b.title=p.family+' / '+p.name;
  const sw=document.createElement('div');sw.className='swatch';sw.style.background='linear-gradient(90deg,'+p.stops.map(s=>`${s.color} ${s.offset*100}%`).join(',')+')';
  const label=document.createElement('div');label.className='preset-label';const name=document.createElement('span');name.textContent=family==='All'?p.family+' · '+p.name:p.name;const mark=document.createElement('span');mark.className='mark';mark.setAttribute('aria-hidden','true');
  function update(){const yes=selected.has(p.id);b.setAttribute('aria-pressed',String(yes));mark.textContent=yes?'✓':'';}
  b.onclick=()=>{if(selected.has(p.id))selected.delete(p.id);else selected.add(p.id);update();renderControls();};update();label.append(name,mark);b.append(sw,label);grid.append(b);
 }renderControls();
}
function renderControls(){const v=visible();$('toggleVisible').textContent=v.length&&v.every(p=>selected.has(p.id))?'Deselect visible':'Select visible';$('toggleVisible').disabled=!v.length;$('count').textContent=`${selected.size} of ${catalog.length} selected`;$('clear').disabled=!selected.size;$('create').disabled=!connected||!selected.size||!$('folder').value.trim()||pending!==null;$('create').textContent=pending!==null?'Creating…':`Create ${selected.size||''} gradient assets`.replace('  ',' ');}
function load(items){catalog=items;selected=new Set();renderFamilies();renderGrid();}
$('toggleVisible').onclick=()=>{const v=visible();const remove=v.every(p=>selected.has(p.id));v.forEach(p=>remove?selected.delete(p.id):selected.add(p.id));renderGrid();};
$('clear').onclick=()=>{selected.clear();renderGrid();};$('folder').oninput=renderControls;
$('create').onclick=()=>{if($('create').disabled)return;pending=++sequence;$('result').hidden=true;renderControls();send({type:'create',requestId:pending,ids:[...selected],folder:$('folder').value});};
window.addEventListener('message',event=>{
 if(!embedded||event.source!==window.parent)return;
 const m=event.data;if(!m||typeof m!=='object')return;
 if(m.type==='init'&&Array.isArray(m.catalog)){if(connected)return;connected=true;document.documentElement.dataset.theme=m.theme==='light'?'light':'dark';$('connection').textContent='';load(m.catalog);}
 if(m.type==='result'&&pending!==null&&m.requestId===pending){pending=null;const c=m.created||[],s=m.skipped||[],f=m.failed||[];$('result').hidden=false;$('summary').textContent=`${c.length} created · ${s.length} skipped · ${f.length} failed`;$('errors').replaceChildren();f.forEach(e=>{const li=document.createElement('li');li.textContent=e.name+': '+e.message;$('errors').append(li);});renderControls();$('result').scrollIntoView({block:'nearest'});}
});
if(embedded){send({type:'ready'});setTimeout(()=>{if(!connected)$('connection').textContent='Unable to connect. Close and reopen the plugin in Penpot.';},5000);}else{$('connection').textContent='Preview mode — open in Penpot to create assets.';fetch('catalog.json').then(r=>{if(!r.ok)throw Error();return r.json();}).then(load).catch(()=>{$('connection').textContent='Unable to load presets. Start the local server.';});}
