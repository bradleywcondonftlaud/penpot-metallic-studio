const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const colors=[],out=[];let handler;
const penpot={theme:'dark',library:{local:{colors,createColor(){const asset={};colors.push(asset);return asset;}}},ui:{onMessage(fn){handler=fn;},sendMessage(m){out.push(m);},open(){}}};
vm.runInNewContext(fs.readFileSync(__dirname+'/public/plugin.js','utf8'),{penpot});
handler({type:'ready'});const catalog=out.pop().catalog;assert.equal(catalog.length,269);assert.equal(new Set(catalog.map(x=>x.id)).size,269);assert.deepEqual(JSON.parse(JSON.stringify(catalog)),JSON.parse(fs.readFileSync(__dirname+'/public/catalog.json')));for(const p of catalog){assert.equal(p.stops[0].offset,0);assert.equal(p.stops.at(-1).offset,1);assert.ok(p.stops.every((s,i)=>/^#[0-9A-F]{6}$/i.test(s.color)&&(!i||s.offset>=p.stops[i-1].offset)));}
const req={type:'create',ids:catalog.map(p=>p.id),folder:'Metallic',requestId:1};handler(req);let result=out.pop();assert.equal(result.created.length,269);assert.equal(result.failed.length,0);handler(req);result=out.pop();assert.equal(result.skipped.length,269);assert.equal(colors.length,269);handler({...req,ids:['bad']});assert.equal(out.pop().failed.length,1);handler({...req,ids:[catalog[0].id],folder:'Test'});assert.equal(out.pop().created.length,1);console.log('PASS: 269 presets, matching catalog, valid stops, asset creation, duplicate skipping, invalid selection, custom folder (mock API).');

for (const family of ["Salmon","Deep Pink","Green Yellow","Lime Green","Dark Green","Olive","Dark Cyan","Aqua","Steel Blue","Blue","Yellow","Peach Puff","Khaki","Thistle","Dark Violet"]) {
  assert.equal(
    catalog.filter(p => p.family === family).length,
    12
  );
}
console.log('PASS: All 15 extended color families validated.');
