import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {languages,labels,links,qq} from '../src/content.mjs';
import {facilities} from '../src/venues.mjs';
import {guides} from '../src/guides.mjs';
import {templates,available,matching,shanghai,campuses,pages} from '../docs/ui.js';

const {venues}=facilities(0);
test('four campuses, multi-use halls and filter combinations',()=>{
  assert.deepEqual(campuses.map(campus=>matching(venues,{campus}).length),[11,11,6,1]);
  assert.equal(matching(venues,{campus:'sp',sport:'gym',space:'indoor'}).length,2);
  assert.equal(matching(venues,{campus:'hb',sport:'gym'}).length,0);
  assert.equal(matching(venues,{campus:'jd',space:'indoor',sport:'basketball'})[0].id,'venue-jd-hall');
});
test('Shanghai time, weekends, closed days and exact boundaries',()=>{
  const hall = venues.find(v=>v.id==='venue-jd-hall');
  const tennis = venues.find(v=>v.id==='venue-sp-south-tennis');
  const fri = shanghai(new Date('2026-12-18T00:00Z'));
  const sat = shanghai(new Date('2026-12-19T00:00Z'));
  assert.deepEqual(sat,{weekend:true,clock:'0800'});
  assert.equal(available(hall,fri),false);
  assert.equal(available(hall,sat),true);
  assert.equal(available(tennis,fri),true);
  assert.equal(available(tennis,sat),false);
  assert.equal(available(tennis,{...sat,clock:'0900'}),true);
  assert.equal(available(hall,{...sat,clock:'2100'}),false);
  assert.equal(matching(venues,{now:true},{...sat,clock:'2359'}).length,0);
});
const reference = [...venues,...guides(0)].map(x=>x.id);
test('persistent IDs are unique and fit the UniGun contract',()=>{
  assert.equal(new Set(reference).size,41);
  for(const id of reference) assert.match(id,/^(venue|course|tip)-[a-z0-9-]{1,60}$/);
  assert.equal(qq,'1128552670');
  assert.equal(readFileSync('docs/CNAME','utf8').trim(),'muscle.hachile.org');
});
for(const [i,[locale,lang,,path]] of languages.entries()) {
  test('content, sources, saved view and links: '+locale,()=>{
    const html=readFileSync('docs'+path+'index.html','utf8');
    const data={locale,t:labels(i),links,qq,...facilities(i),articles:guides(i)};
    assert.ok(html.includes('<html lang="'+lang+'"'));
    assert.ok(html.includes(JSON.stringify(data)));
    assert.ok(html.includes('https://unigun.hachile.org/?connect=muscle'));
    for(const [,,,url] of languages) assert.ok(html.includes('data-path="'+url+'"'));
    const view=templates(data);
    const items=[...data.venues,...data.articles];
    assert.deepEqual(items.map(x=>x.id),reference);
    const all=new Set(reference);
    const fragments=[html,view.detail(null,all),...items.map(x=>view.detail(x,all)),...pages.map(key=>view.page(key,undefined,all))].join('');
    assert.doesNotMatch(fragments,/undefined|NaN|https:\/\/(?:home\.|site\.|www\.)?hachile\.org\//);
    assert.equal((view.page('saved',undefined,all).match(/data-save=/g)||[]).length,41);
    const icons=readFileSync('docs/assets/icons.svg','utf8');
    for(const [,symbol] of fragments.matchAll(/icons\.svg#(\w+)/g)) assert.ok(icons.includes('id="'+symbol+'"'),symbol);
    for(const [,file] of fragments.matchAll(/(?:href|src)="(\/assets\/[^"#]+)/g)) assert.ok(existsSync('docs'+file),file);
    for(const article of data.articles) for(const key of article.sources) assert.ok(links[key]?.startsWith('https://'));
  });
}
