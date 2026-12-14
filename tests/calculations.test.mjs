import test from 'node:test';
import assert from 'node:assert/strict';
import { adimMesafesi, sureFormatla, haversine, hizHesapla, toplamHesapla } from '../utils/calculations.js';
import { rekorlariHesapla } from '../utils/records.js';
import { aktivitePaylasimMetni } from '../utils/shareActivity.js';

test('Süre, adım tahmini, hız', () => {
  assert.equal(sureFormatla(3661), '01:01:01');
  assert.equal(adimMesafesi(3000), 2.1);
  assert.ok(Math.abs(hizHesapla(2.1, 1800) - 4.2) < 0.001);
});
test('Haversine mesafesi', () => {
  assert.equal(haversine({latitude:0,longitude:0},{latitude:0,longitude:0}), 0);
  assert.ok(Math.abs(haversine({latitude:0,longitude:0},{latitude:0,longitude:1}) - 111195) < 2);
});
test('Günlük toplamlar', () => {
  assert.deepEqual(toplamHesapla([{steps:3000,duration:1800,distance:2.1,calories:120},{steps:1000}]),{steps:4000,duration:1800,distance:2.1,calories:120});
});
test('Rekorlar: aynı gün toplamı, yıl geçişi ve kesintili seri', () => {
  const records = rekorlariHesapla([
    {date:'2026-12-31',steps:1000,duration:500,distance:0.7},
    {date:'2027-01-01',steps:2000,duration:300,distance:1.4},
    {date:'2027-01-01',steps:3000,duration:1800,distance:2.1},
    {date:'2027-01-02',steps:100,duration:100,distance:0.1},
    {date:'2027-01-04',steps:1200,duration:600,distance:5}
  ]);
  assert.equal(records.longest.duration,1800);
  assert.equal(records.farthest.distance,5);
  assert.deepEqual(records.bestDay,{date:'2027-01-01',steps:5000});
  assert.equal(records.longestStreak,3);
  assert.equal(rekorlariHesapla([]).longestStreak,0);
});
test('Paylaşım GPS ve kullanıcı kimliği içermez', () => {
  const result = aktivitePaylasimMetni({type:'Yürüyüş', date:'2026-12-14',duration:1830,steps:3000,distance:2.1,route:[{latitude:41.12345,longitude:32.98765}],uid:'private-user'});
  assert.match(result,/30 dk 30 sn/);
  assert.match(result,/2\.10 km/);
  assert.doesNotMatch(result,/41\.12345|32\.98765|private-user/);
});
