const test = require('node:test');
const assert = require('node:assert/strict');
const { loadPage } = require('./calculator-page');

const page = () => loadPage('electrical-calculator.html');
const tab = (p, name) => p.click(`#tabPicker [data-tab=${name}]`);

test('electrical: HTML initial values are retained', () => {
  const p = page();
  assert.deepEqual(['ohmV', 'ohmI', 'ohmR', 'cableLengthInput'].map(p.shown), ['12', '2', '6', '15']);
});

// 세 대상을 각각 구하고, 활성 입력칸 하나씩 바꾼 뒤 매번 확인한다.
for (const [solve, a, b, x, y, calc, unit] of [
  ['v', 'ohmI', 'ohmR', 1.37, 17.2, (i, r) => i * r, 'V'],
  ['i', 'ohmV', 'ohmR', 48.3, 13.7, (v, r) => v / r, 'A'],
  ['r', 'ohmV', 'ohmI', 23.7, 1.83, (v, i) => v / i, 'Ω'],
]) test(`electrical: Ohm solve ${solve}, both editable fields`, () => {
  const p = page();
  p.click(`#ohmSolvePicker [data-solve=${solve}]`);
  p.input(a, x);
  p.near('ohmResultVal', calc(x, Number(p.shown(b))), { [a]: x, [b]: p.shown(b) }, 648);
  p.input(b, y);
  p.near('ohmResultVal', calc(x, y), { [a]: x, [b]: y }, 648);
  p.near(`ohm${solve.toUpperCase()}`, calc(x, y), { [a]: x, [b]: y }, 651);
  assert.equal(p.shown('ohmResultUnit'), unit);
});

for (const [formula, a, b, x, y, expected] of [
  ['vi', 'powerV', 'powerI', 23.7, 1.83, 23.7 * 1.83],
  ['i2r', 'powerI2', 'powerR2', 1.83, 13.7, 1.83 ** 2 * 13.7],
  ['v2r', 'powerV2', 'powerR3', 23.7, 13.7, 23.7 ** 2 / 13.7],
]) test(`electrical: power ${formula}`, () => {
  const p = page();
  tab(p, 'power');
  p.click(`#powerFormulaPicker [data-formula=${formula}]`);
  p.input(a, x); p.input(b, y);
  p.near('powerResultVal', expected, { formula, [a]: x, [b]: y }, 686);
});

for (const wiring of ['series', 'parallel']) {
  for (const values of [[4, 8], [3.5, 6.8, 15], [8, 8, 8, 8, 8, 8, 8, 8]]) {
    test(`electrical: ${wiring} impedance ${values}`, () => {
      const p = page();
      tab(p, 'impedance');
      for (let i = 2; i < values.length; i++) p.click('addZoneBtn');
      p.click(`#wiringPicker [data-wiring=${wiring}]`);
      p.get('zoneList').querySelectorAll('.zone-input').forEach((el, i) => p.input(el, values[i]));
      const expected = wiring === 'series' ? values.reduce((a, b) => a + b) : 1 / values.reduce((a, b) => a + 1 / b, 0);
      p.near('impedanceResultVal', expected, { wiring, values }, 733);
    });
  }
}

for (const [db, ratio, coefficient] of [['dbInput', 'dbRatioInput', 10], ['dbVoltInput', 'dbVoltRatioInput', 20]]) {
  for (const value of [-12, 0, 7.3]) test(`electrical: ${coefficient}log dB ${value} to ratio`, () => {
    const p = page(); tab(p, 'db'); p.input(db, value);
    p.near(ratio, 10 ** (value / coefficient), { [db]: value }, coefficient === 10 ? 761 : 775);
  });
  for (const value of [0.125, 1, 3.7]) test(`electrical: ratio ${value} to ${coefficient}log dB`, () => {
    const p = page(); tab(p, 'db'); p.input(ratio, value);
    p.near(db, coefficient * Math.log10(value), { [ratio]: value }, coefficient === 10 ? 767 : 781);
  });
}

// 0 dBu: 600 Ω 부하에 1 mW, 0 dBV: 1 V RMS.
for (const [source, value, volts] of [
  ['voltAbsInput', 0.2, 0.2], ['voltAbsInput', 2.37, 2.37],
  ['dbVInput', -10, 10 ** (-10 / 20)], ['dbVInput', 6, 10 ** (6 / 20)],
  ['dbuInput', 0, Math.sqrt(0.001 * 600)], ['dbuInput', 4, Math.sqrt(0.001 * 600) * 10 ** (4 / 20)],
]) test(`electrical: voltage reference from ${source}=${value}`, () => {
  const p = page(); tab(p, 'db'); p.input(source, value);
  const expected = { voltAbsInput: volts, dbVInput: 20 * Math.log10(volts), dbuInput: 20 * Math.log10(volts / Math.sqrt(0.001 * 600)) };
  for (const [id, result] of Object.entries(expected)) if (id !== source) p.near(id, result, { [source]: value }, 792);
});

for (const [source, value, watts] of [
  ['powerAbsInput', 0.002, 0.002], ['powerAbsInput', 23.7, 23.7],
  ['dbWInput', -6, 10 ** (-6 / 10)], ['dbWInput', 13, 10 ** (13 / 10)],
  ['dbmInput', 0, 0.001], ['dbmInput', 36, 0.001 * 10 ** (36 / 10)],
]) test(`electrical: power reference from ${source}=${value}`, () => {
  const p = page(); tab(p, 'db'); p.input(source, value);
  const expected = { powerAbsInput: watts, dbWInput: 10 * Math.log10(watts), dbmInput: 10 * Math.log10(watts / 0.001) };
  for (const [id, result] of Object.entries(expected)) if (id !== source) p.near(id, result, { [source]: value }, 815);
});

for (const [source, value, rms] of [
  ['acRmsInput', 2.37, 2.37], ['acPeakInput', 3.7, 3.7 / Math.sqrt(2)], ['acPpInput', 5.3, 5.3 / (2 * Math.sqrt(2))],
]) test(`electrical: sinusoidal RMS/peak/peak-to-peak from ${source}`, () => {
  const p = page(); tab(p, 'acwave'); p.input(source, value);
  for (const [id, expected] of Object.entries({ acRmsInput: rms, acPeakInput: rms * Math.sqrt(2), acPpInput: rms * 2 * Math.sqrt(2) })) {
    if (id !== source) p.near(id, expected, { [source]: value }, 835);
  }
});

// 20°C 구리 도체 표, Ω/km. 편도 길이는 왕복 경로의 절반이다.
for (const [awg, ohmsPerKm] of [[18, 20.95], [16, 13.17], [14, 8.286], [12, 5.211], [10, 3.277]]) {
  for (const [length, current] of [[15, 2], [37.5, 4.2]]) test(`electrical: AWG ${awg}, ${length} m, ${current} A`, () => {
    const p = page(); tab(p, 'cable'); p.click(`#awgPicker [data-awg="${awg}"]`);
    p.input('cableLengthInput', length); p.input('cableCurrentInput', current);
    const resistance = ohmsPerKm * (2 * length / 1000);
    const inputs = { awg, length, current };
    p.near('cableResistanceVal', resistance, inputs, 880);
    p.near('cableVoltageDropVal', current * resistance, inputs, 881);
    p.near('cablePowerLossVal', current ** 2 * resistance, inputs, 882);
  });
}

for (const [name, setup, ids] of [
  ['Ohm V', p => p.click('#ohmSolvePicker [data-solve=v]'), ['ohmI', 'ohmR']],
  ['Ohm I', () => {}, ['ohmV', 'ohmR']],
  ['Ohm R', p => p.click('#ohmSolvePicker [data-solve=r]'), ['ohmV', 'ohmI']],
  ...[['vi', 'powerV', 'powerI'], ['i2r', 'powerI2', 'powerR2'], ['v2r', 'powerV2', 'powerR3']].map(([f, ...ids]) =>
    [`power ${f}`, p => { tab(p, 'power'); p.click(`#powerFormulaPicker [data-formula=${f}]`); }, ids]),
  ['dB', p => tab(p, 'db'), ['dbInput', 'dbRatioInput', 'dbVoltInput', 'dbVoltRatioInput', 'voltAbsInput', 'dbVInput', 'dbuInput', 'powerAbsInput', 'dbWInput', 'dbmInput']],
  ['wave', p => tab(p, 'acwave'), ['acRmsInput', 'acPeakInput', 'acPpInput']],
  ['cable', p => tab(p, 'cable'), ['cableLengthInput', 'cableCurrentInput']],
]) test(`electrical: ${name} blank/zero/negative stay finite`, () => {
  for (const id of ids) for (const value of ['', 0, -1]) {
    const p = page(); setup(p); p.input(id, value); p.finite({ [id]: value }, 514);
  }
});

for (const wiring of ['series', 'parallel']) test(`electrical: ${wiring} invalid impedance stays finite`, () => {
  for (const value of ['', 0, -1]) {
    const p = page(); tab(p, 'impedance'); p.click(`#wiringPicker [data-wiring=${wiring}]`);
    p.input(p.get('zoneList').querySelector('.zone-input'), value); p.finite({ wiring, impedance: value }, 731);
  }
});
