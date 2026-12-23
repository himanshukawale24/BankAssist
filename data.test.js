import test from 'node:test';
import assert from 'node:assert/strict';
import {services,copy,faqs,matchServices} from './data.js';
test('every service is fully localized and has unique id',()=>{
assert.equal(services.length,15);assert.equal(new Set(services.map(x=>x.id)).size,15);
for(const s of services)for(const item of [s.name,...s.docs,...s.steps])for(const l of ['en','hi','mr'])assert.ok(item[l]?.trim());
for(const item of [...Object.values(copy),...faqs.flat()])for(const l of ['en','hi','mr'])assert.ok(item[l]?.trim())
});
test('matches English, Marathi and Hindi deposit',()=>{for(const q of ['deposit cash','मला पैसे जमा करायचे आहेत','मुझे नकद जमा करना है'])assert.equal(matchServices(q)[0].id,'deposit')});
test('correct account and card routes',()=>{assert.equal(matchServices('open new account')[0].id,'account');assert.equal(matchServices('block card immediately')[0].id,'block');assert.equal(matchServices('reset PIN')[0].id,'pin')});
test('no match and whitespace return empty',()=>{assert.deepEqual(matchServices('  '),[]);assert.deepEqual(matchServices('weather forecast'),[])});
test('no duplicate search results',()=>{const r=matchServices('cash deposit and withdraw');assert.equal(r.length,new Set(r.map(s=>s.id)).size)});
