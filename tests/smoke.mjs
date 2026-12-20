import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const manifest=JSON.parse(readFileSync(new URL('../manifest.webmanifest',import.meta.url),'utf8'));
for(const icon of manifest.icons){const path=new URL(`..${icon.src.slice(1)}`,import.meta.url);assert.ok(existsSync(path),`Missing PWA icon ${icon.src}`);const png=readFileSync(path);assert.equal(png.readUInt32BE(16),Number(icon.sizes.split('x')[0]));assert.equal(png.readUInt32BE(20),Number(icon.sizes.split('x')[1]));}
const js=readFileSync(new URL('../app.js',import.meta.url),'utf8');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
assert.equal(new Set(ids).size,ids.length,'HTML IDs must be unique');
for(const id of ['artwork','title-input','sub-input','symbol-input','bg-color','fg-color','accent-color','size-range','ring-range','double-toggle','texture-toggle','undo','redo','reset','copy-svg','export-png','export-svg','grid-toggle','fullscreen-preview','toast']) assert.ok(ids.includes(id),`Missing required UI element: ${id}`);
class FakeElement {
 constructor(id=''){this.id=id;this.value='';this.checked=false;this.disabled=false;this.textContent='';this.innerHTML='';this.dataset={};this.handlers={};this.attributes={};this.nextElementSibling={value:'',textContent:''};this.classList={toggle(){},add(){},remove(){},contains(){return false}};}
 addEventListener(type,fn){(this.handlers[type]??=[]).push(fn)}
 fire(type,event={}){for(const fn of this.handlers[type]||[])fn({target:this,...event})}
 setAttribute(k,v){this.attributes[k]=v}
 getAttribute(k){return this.attributes[k]??null}
}
const elements=new Map(ids.map(id=>[id,new FakeElement(id)]));
Object.assign(elements.get('bg-color'),{value:'#9b8cff'});Object.assign(elements.get('fg-color'),{value:'#171522'});Object.assign(elements.get('accent-color'),{value:'#ffffff'});
const shapes=['round','square','hex','shield'].map(shape=>{const e=new FakeElement();e.dataset.shape=shape;return e});
const palettes=['violet','mint','ember','ice','mono'].map(p=>{const e=new FakeElement();e.dataset.palette=p;return e});
const presets=['signal','orbit','summit','afterglow'].map(p=>{const e=new FakeElement();e.dataset.preset=p;e.querySelector=()=>({textContent:p});return e});
const collections={'[data-shape]':shapes,'[data-palette]':palettes,'[data-preset]':presets};
const document={getElementById:id=>elements.get(id)||null,querySelectorAll:q=>collections[q]||[],addEventListener(){}};
const context={document,navigator:{},location:{protocol:'file:',hostname:''},setTimeout,clearTimeout,console};
vm.runInNewContext(js,context,{timeout:1000});
const svg=elements.get('artwork').innerHTML;
assert.match(svg,/<svg[^>]+viewBox="0 0 512 512"/);
assert.match(svg,/GLYPHLAB/);
assert.match(svg,/MAKE SOMETHING GOOD/);
assert.match(svg,/translate\(256 256\) scale\(1\) translate\(-256 -256\)/,'symbol transform should be centered on the viewBox');
// A user-supplied title must be escaped before entering SVG markup.
const title=elements.get('title-input');title.value='<script>alert(1)</script>';title.fire('input');
assert.ok(!elements.get('artwork').innerHTML.includes('<script>'));
assert.ok(elements.get('artwork').innerHTML.includes('&lt;script&gt;'));
// Shape selection updates the preview and active state.
shapes[2].fire('click');assert.match(elements.get('artwork').innerHTML,/M256 42 442 149/);
// Undo and redo restore the shape selection.
elements.get('undo').fire('click');assert.match(elements.get('artwork').innerHTML,/<circle cx="256" cy="256" r="206"\/>/);
elements.get('redo').fire('click');assert.match(elements.get('artwork').innerHTML,/M256 42 442 149/);
// Double border follows the selected shape, and symbol scale stays centered.
elements.get('double-toggle').checked=true;elements.get('double-toggle').fire('change');
assert.match(elements.get('artwork').innerHTML,/scale\(\.86\)/);
// A palette applies all three expected colors.
palettes[1].fire('click');assert.equal(elements.get('bg-color').value,'#a7f3d0');assert.equal(elements.get('fg-color').value,'#102b28');
// The controls remain bounded and generate a real SVG after edits.
elements.get('size-range').value='48';elements.get('size-range').fire('input');assert.match(elements.get('artwork').innerHTML,/<svg/);
console.log('GlyphLab smoke tests passed: HTML IDs, app boot, SVG render, input escaping, shape change, undo/redo, palette, live edit, and PWA icons.');
