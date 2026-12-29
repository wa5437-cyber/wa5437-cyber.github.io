const test = require('node:test');
const assert = require('node:assert/strict');
const { loadPage } = require('./calculator-page');

const page = () => loadPage('delay-calculator.html');
const sound = temperature => 331.3 + 0.606 * temperature;
const zones = p => p.get('zoneList').querySelectorAll('.zone');
const zoneInput = row => row.querySelector('input[type=number]');
const zoneResult = row => row.querySelector('.result-cell .val');

for (const temperature of [-10, 0, 0.5, 15, 40]) test(`delay: sound speed ${temperature} C`, () => {
  const p = page(); p.input('tempInput', temperature);
  p.near('speedReadout', sound(temperature), { temperature }, 450);
  p.click('#unitToggle [data-unit=ft]');
  p.near('speedReadout', sound(temperature) / 0.3048, { temperature, unit: 'ft' }, 463);
});

// 두 거리는 같은 기준점(메인 스피커 위치나 그 뒤의 무대)에서 잰다. 소리는 메인을 떠나 (존 - 메인)만큼 더 간다.
for (const [main, distances, precedence, temperature] of [
  [0, [20, 45], 0, 15], [30, [45, 65], 0, 15], [30, [45, 25], 10, 15],
  [10, [30, 40], 0, 15], [10, [12, 8], 20, 0],
  [17.3, [17.3, 22.1], 7, 40],
]) test(`delay: zone delay, main ${main}, zones ${distances}, offset ${precedence}, ${temperature} C`, () => {
  const p = page(); p.input('tempInput', temperature); p.input('mainDistInput', main); p.input('precedenceInput', precedence);
  p.checkAll(zones(p).map((row, i) => () => {
    p.input(zoneInput(row), distances[i]);
    const expected = Math.max(0, (distances[i] - main) / sound(temperature) * 1000 + precedence);
    p.near(zoneResult(row), expected, { main, zone: distances[i], precedence, temperature }, 475);
  }));
});

for (const direction of ['m to ft', 'm to ft to m']) test(`delay: same zone answer after ${direction}`, () => {
  const p = page(); p.input('tempInput', 15); p.input('mainDistInput', 12.3); p.input('precedenceInput', 10);
  zones(p).forEach(row => p.input(zoneInput(row), 24.7));
  const expected = 10; // 같은 거리에서는 선행 오프셋만 남는다.
  p.input('mainDistInput', 24.7);
  p.click('#unitToggle [data-unit=ft]');
  if (direction.endsWith('to m')) p.click('#unitToggle [data-unit=m]');
  zones(p).forEach(row => p.near(zoneResult(row), expected, { mainM: 24.7, zoneM: 24.7, precedence: 10, direction }, 539));
});

for (const direction of ['m to ft', 'm to ft to m']) test(`delay: unequal distances preserve physical delay after ${direction}`, () => {
  const p = page(); p.input('tempInput', 15); p.input('mainDistInput', 12.3); p.input('precedenceInput', 10);
  const row = zones(p)[0]; p.input(zoneInput(row), 24.7);
  const expected = (24.7 - 12.3) / sound(15) * 1000 + 10;
  p.click('#unitToggle [data-unit=ft]');
  if (direction.endsWith('to m')) p.click('#unitToggle [data-unit=m]');
  p.near(zoneResult(row), expected, { mainM: 12.3, zoneM: 24.7, precedence: 10, direction }, 539);
});

function phaseValues(p, time, frequency, inputs) {
  const degrees = time / 1000 * frequency * 360;
  p.near('phTimeInput', time, inputs, 649);
  p.near('phDistInput', sound(15) * time / 1000, inputs, 650);
  p.near('phFreqInput', frequency, inputs, 629);
  p.near('phPhaseInput', ((degrees % 360) + 360) % 360, inputs, 659);
}

test('delay: time input updates distance and phase', () => {
  const p = page(); p.input('phFreqInput', 137); p.input('phTimeInput', 3.7);
  phaseValues(p, 3.7, 137, { milliseconds: 3.7, frequency: 137 });
});

test('delay: distance input updates time and phase', () => {
  const p = page(); p.input('phFreqInput', 137); p.input('phDistInput', 0.73);
  const time = 0.73 / sound(15) * 1000;
  p.near('phTimeInput', time, { meters: 0.73, frequency: 137 }, 649);
  p.near('phPhaseInput', time / 1000 * 137 * 360, { meters: 0.73, frequency: 137 }, 659);
});

test('delay: frequency input preserves time/distance and updates phase', () => {
  const p = page(); p.input('phTimeInput', 1.3); p.input('phFreqInput', 337);
  phaseValues(p, 1.3, 337, { milliseconds: 1.3, frequency: 337 });
});

for (const phase of [90, 810, 1080]) test(`delay: phase ${phase} degrees retains complete cycles`, () => {
  const p = page(); p.input('phFreqInput', 1000); p.input('phPhaseInput', phase);
  const time = phase / 360; const inputs = { phase, frequency: 1000 };
  p.near('phTimeInput', time, inputs, 649);
  p.near('phDistInput', sound(15) * time / 1000, inputs, 650);
  p.near('phPhaseInput', phase, inputs, 659);
  const wrapped = phase % 360;
  const cycles = Math.floor(phase / 360);
  const label = cycles ? `${wrapped}° (총 ${cycles}사이클 + ${wrapped}°)` : `${wrapped}°`;
  assert.equal(p.shown('phaseWrapLabel'), label, `delay-calculator.html:661 입력=${phase}° 출력=${p.shown('phaseWrapLabel')} 바른값=${label}`);
  p.get('phPhaseInput').dispatchEvent({ type: 'change' });
  p.near('phPhaseInput', wrapped, inputs, 709);
  p.input('phFreqInput', 1000);
  p.near('phTimeInput', time, inputs, 649);
  p.near('phPhaseInput', wrapped, inputs, 659);
});

test('delay: time over one cycle shows wrapped phase and cycle count', () => {
  const p = page(); p.input('phFreqInput', 1000); p.input('phTimeInput', 2.25);
  phaseValues(p, 2.25, 1000, { milliseconds: 2.25, frequency: 1000 });
  assert.equal(p.shown('phaseWrapLabel'), '90° (총 2사이클 + 90°)');
});

test('delay: physical phase distance survives meters/feet round trip', () => {
  const p = page(); p.input('phFreqInput', 137); p.input('phTimeInput', 3.7);
  const distance = sound(15) * 0.0037;
  p.click('#unitToggle [data-unit=ft]');
  p.checkAll([
    // 화면의 미터 값(소수 셋째 자리)을 환산하므로 그 반올림만큼은 다를 수 있다.
    () => assert.ok(Math.abs(Number(p.shown('phDistInput')) - distance / 0.3048) <= 0.0005 / 0.3048 + 0.0005,
      `delay-calculator.html:544 출력=${p.shown('phDistInput')}ft 바른값=${distance / 0.3048}`),
    () => p.near('phTimeInput', 3.7, { unit: 'ft' }, 544),
    () => {
      p.click('#unitToggle [data-unit=m]');
      p.near('phDistInput', distance, { milliseconds: 3.7, unit: 'm' }, 544);
    },
  ]);
});

// 표에서 출력 단위(s/ms)를 실제 시간으로 환산해 마지막 자리의 절반만 허용한다.
function timeCell(p, cell, expectedMs, inputs, line) {
  const actual = cell.textContent.trim();
  assert.match(actual, /^-?\d+(?:\.\d+)?(?:ms|s)$/);
  p.near(cell, actual.endsWith('ms') ? expectedMs : expectedMs / 1000, inputs, line);
}

for (const bpm of [60, 120, 137, 240]) test(`delay: all normal/dotted/triplet notes at ${bpm} BPM`, () => {
  const p = page(); p.input('bpmInput', bpm);
  const rows = p.get('tempoTable').querySelectorAll('.tempo-row').slice(1);
  assert.equal(rows.length, 6);
  const denominators = [1, 2, 4, 8, 16, 32];
  rows.forEach((row, i) => {
    const cells = row.querySelectorAll('.tempo-cell');
    assert.equal(cells[0].querySelector('span').textContent, `1/${denominators[i]}`);
    [1, 3 / 2, 2 / 3].forEach((factor, j) => timeCell(p, cells[j + 1], 60000 / bpm * (4 / denominators[i]) * factor,
      { bpm, note: `1/${denominators[i]}`, kind: ['normal', 'dotted', 'triplet'][j] }, 773));
  });
});

// 프리셋 계약: 총 길이는 8/4/2/1 박, 프리딜레이는 1/8~1/64 박.
// 이는 물리적 잔향시간 법칙이 아니라 음악적 시작점이다.
for (const bpm of [60, 120, 137]) test(`delay: reverb preset table at ${bpm} BPM`, () => {
  const p = page(); p.input('bpmInput', bpm);
  const rows = p.get('reverbTable').querySelectorAll('.tempo-row').slice(1);
  const presets = [['Hall', 8, 1 / 8], ['Big Room', 4, 1 / 16], ['Small Room', 2, 1 / 32], ['Tight Ambience', 1, 1 / 64]];
  assert.equal(rows.length, presets.length);
  rows.forEach((row, i) => {
    const [name, totalBeats, preBeats] = presets[i];
    const cells = row.querySelectorAll('.tempo-cell');
    assert.equal(cells[0].querySelector('div').textContent, name);
    const beatMs = 60000 / bpm;
    [preBeats, totalBeats - preBeats, totalBeats].forEach((beats, j) =>
      timeCell(p, cells[j + 1], beats * beatMs, { bpm, preset: name, column: ['pre', 'decay', 'total'][j] }, 819));
  });
});

for (const id of ['tempInput', 'mainDistInput', 'precedenceInput', 'phTimeInput', 'phDistInput', 'phFreqInput', 'phPhaseInput', 'bpmInput']) {
  test(`delay: ${id} blank/zero/negative stay finite`, () => {
    for (const value of ['', 0, -1]) {
      const p = page(); p.input(id, value); p.finite({ [id]: value }, 432);
    }
  });
}

test('delay: zone blank/zero/negative stays finite', () => {
  for (const value of ['', 0, -1]) {
    const p = page(); p.input(zoneInput(zones(p)[0]), value); p.finite({ zoneDistance: value }, 470);
  }
});
