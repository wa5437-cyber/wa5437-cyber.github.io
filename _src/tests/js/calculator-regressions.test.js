// 12/29에 고친 동작이 되돌아가지 않게 지킨다(감시부 장부 1109).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { loadPage } = require('./calculator-page');

const tab = (p, name) => p.click(`#tabPicker [data-tab=${name}]`);

test('delay: blank temperature is 20 C, zero stays 0 C', () => {
  const p = loadPage('delay-calculator.html');
  p.input('tempInput', '');
  assert.equal(p.shown('speedReadout'), '343.4 m/s');
  p.input('tempInput', 0);
  assert.equal(p.shown('speedReadout'), '331.3 m/s');
});

test('delay: labels name the stage-side reference point, not the listening position', () => {
  const html = fs.readFileSync(path.join(__dirname, '../../../delay-calculator.html'), 'utf8');
  const data = JSON.parse(html.match(/window\.I18N_DATA = (\{.*\});<\/script>/)[1]);
  assert.ok(html.includes('data-i18n="zone_dist_label"'));   // 언어를 바꾸면 존 이름도 바뀐다
  for (const key of ['label_main_dist', 'zone_dist_label']) {
    assert.deepEqual(Object.keys(data[key]).sort(), ['en', 'es', 'ja', 'ko', 'zh']);
    for (const [lang, word] of Object.entries({ ko: '무대 쪽', en: 'Stage-side', ja: 'ステージ側', es: 'lado del escenario', zh: '舞台侧' })) {
      assert.ok(data[key][lang].includes(word), `${key} ${lang}`);
    }
  }
});

test('electrical: parallel with a 0 ohm or blank speaker shows no value', () => {
  for (const value of ['', 0, -1]) {
    const p = loadPage('electrical-calculator.html');
    tab(p, 'impedance'); p.click('#wiringPicker [data-wiring=parallel]');
    const input = p.get('zoneList').querySelector('.zone-input');
    p.input(input, value);
    assert.equal(p.shown('impedanceResultVal'), '--');
    p.input(input, 8);
    assert.equal(p.shown('impedanceResultVal'), '4.00');
  }
});

test('electrical: very small levels are not rounded to zero', () => {
  for (const [source, value, target, expected] of [
    ['dbWInput', -60, 'powerAbsInput', 1e-6], ['dbmInput', -60, 'powerAbsInput', 1e-9],
    ['dbVInput', -100, 'voltAbsInput', 1e-5], ['dbInput', -60, 'dbRatioInput', 1e-6], ['dbVoltInput', -100, 'dbVoltRatioInput', 1e-5],
  ]) {
    const p = loadPage('electrical-calculator.html');
    tab(p, 'db'); p.input(source, value);
    const actual = Number(p.shown(target));
    assert.ok(Math.abs(actual / expected - 1) < 0.001, `${source}=${value}: ${p.shown(target)}`);
  }
});
