const test = require('node:test');
const assert = require('node:assert/strict');
const { loadPage } = require('./calculator-page');

const page = () => loadPage('acoustics-calculator.html');
const tab = (p, name) => p.click(`#tabPicker [data-tab=${name}]`);
// 건조 공기의 실온 부근 선형 근사, m/s.
const sound = t => 331.3 + 0.606 * t;

for (const temperature of [-10, 0, 0.5, 15, 40]) test(`acoustics: sound speed at ${temperature} C`, () => {
  const p = page(); p.input('tempInput', temperature);
  p.near('speedReadout', sound(temperature), { temperature }, 668);
});

// 숫자가 아닌 값일 때만 기본값(20도)을 쓴다.
test('acoustics: blank temperature falls back to 20 C', () => {
  const p = page(); p.input('tempInput', '');
  p.near('speedReadout', sound(20), { temperature: '' }, 668);
});

for (const [temperature, frequency] of [[-10, 20], [0, 1000], [0.5, 125], [15, 440], [40, 20000]]) {
  test(`acoustics: period and wavelength ${temperature} C, ${frequency} Hz`, () => {
    const p = page(); p.input('tempInput', temperature); p.input('freqInput', frequency);
    const inputs = { temperature, frequency };
    p.checkAll([
      () => p.near('periodVal', 1000 / frequency, inputs, 891),
      () => p.near('wavelengthVal', sound(temperature) / frequency, inputs, 892),
      () => p.near('quarterWaveVal', sound(temperature) / (4 * frequency), inputs, 893),
    ]);
  });
}

// MIDI 음 번호는 시험의 독립적인 평균율 기준이다.
for (const [note, midi, canonical] of [
  ['A4', 69, 'A4'], ['C#3', 49, 'C#3'], ['Bb2', 46, 'A#2'],
  ['D♭4', 61, 'C#4'], ['F♯5', 78, 'F#5'], ['B#3', 60, 'C4'],
  ['Cb4', 59, 'B3'], ['C-1', 0, 'C-1'], ['B3', 59, 'B3'], ['C4', 60, 'C4'],
]) test(`acoustics: note ${note} to frequency`, () => {
  const p = page(); const expected = 440 * 2 ** ((midi - 69) / 12);
  p.input('noteInput', note);
  p.near('noteInputHint', expected, { note }, 1685);
  p.click('noteApplyBtn');
  p.near('freqInput', expected, { note }, 1694);
  // 매우 낮은 음은 입력 주파수의 0.01 Hz 반올림으로 cents가 생길 수 있다.
  assert.equal(p.shown('noteVal').replace(/ \([+-]?\d+c\)$/, ''), canonical, `입력=${note}, 출력=${p.shown('noteVal')}, 바른값=${canonical}, acoustics-calculator.html:901`);
});

for (const [midi, note] of [[0, 'C-1'], [59, 'B3'], [60, 'C4'], [61, 'C#4'], [69, 'A4'], [72, 'C5']]) {
  test(`acoustics: frequency to note ${note}`, () => {
    const p = page(); const frequency = 440 * 2 ** ((midi - 69) / 12);
    p.input('freqInput', frequency);
    assert.equal(p.shown('noteVal'), note, `acoustics-calculator.html:901 입력=${frequency} Hz 출력=${p.shown('noteVal')} 바른값=${note}`);
  });
}

for (const n of [1, 2, 3, 6, 12, 24]) test(`acoustics: 1/${n} octave F1/F2/Q`, () => {
  const p = page(); tab(p, 'band'); p.input('bandFreqInput', 1000);
  const low = 1000 / 2 ** (1 / (2 * n));
  const high = 1000 * 2 ** (1 / (2 * n));
  if ([1, 3, 6, 12].includes(n)) p.click(`#bandwidthPicker [data-oct="${n}"]`);
  else p.input('qFactorInput', 1000 / (high - low));
  const inputs = { frequency: 1000, octave: 1 / n };
  p.near('bandLowVal', low, inputs, 1066);
  p.near('bandHighVal', high, inputs, 1067);
  p.near('bandWidthVal', high - low, inputs, 1068);
  p.near('bandQVal', 1000 / (high - low), inputs, 1069);
});

for (const [center, q] of [[63, 0.7], [1370, 5.3]]) test(`acoustics: direct Q ${q}, center ${center}`, () => {
  const p = page(); tab(p, 'band'); p.input('bandFreqInput', center); p.input('qFactorInput', q);
  // F1*F2=F0², F2-F1=F0/Q.
  const ratio = Math.sqrt(1 + 1 / (4 * q ** 2)) + 1 / (2 * q);
  const inputs = { center, q };
  p.near('bandLowVal', center / ratio, inputs, 1066);
  p.near('bandHighVal', center * ratio, inputs, 1067);
  p.near('bandWidthVal', center / q, inputs, 1068);
  p.near('bandQVal', q, inputs, 1069);
});

for (const temperature of [0, 0.5, 15, 40]) test(`acoustics: distance/time and shared temperature ${temperature}`, () => {
  const p = page(); tab(p, 'delay'); p.input('delayTempInput', temperature);
  assert.equal(p.shown('tempInput'), String(temperature));
  p.checkAll([
    () => {
      p.input('delayDistInput', 17.3);
      p.near('delayTimeInput', 17300 / sound(temperature), { temperature, distance: 17.3 }, 1174);
    },
    () => {
      p.input('delayTimeInput', 23.7);
      p.near('delayDistInput', sound(temperature) * 0.0237, { temperature, milliseconds: 23.7 }, 1177);
    },
    () => {
      p.input('tempInput', 25);
      assert.equal(p.shown('delayTempInput'), '25');
      p.near('delaySpeedReadout', sound(25), { temperature: 25 }, 1170);
    },
  ]);
});

for (const [source, coefficient] of [['point', 20], ['line', 10], ['plane', 0]]) {
  for (const [referenceDistance, targetDistance] of [[1, 2], [2, 17], [10, 1]]) {
    test(`acoustics: ${source} attenuation ${referenceDistance} to ${targetDistance} m`, () => {
      const p = page(); tab(p, 'volume'); p.click(`#sourceTypePicker [data-src=${source}]`);
      p.input('volRefSplInput', 97.3); p.input('volRefDistInput', referenceDistance); p.input('volTargetDistInput', targetDistance);
      const change = -coefficient * Math.log10(targetDistance / referenceDistance);
      const inputs = { source, referenceSPL: 97.3, referenceDistance, targetDistance };
      p.near('volTargetSplVal', 97.3 + change, inputs, 1325);
      p.near('volLossVal', change, inputs, 1326);
    });
  }
}

for (const [sensitivity, distance, target] of [[98, 10, 100], [90, 1, 60], [95, 2, 95], [89, 30, 105]]) {
  test(`acoustics: required watts ${sensitivity} dB, ${distance} m, ${target} dB`, () => {
    const p = page(); tab(p, 'volume'); p.input('volSensitivityInput', sensitivity);
    p.input('volPowerDistInput', distance); p.input('volDesiredSplInput', target);
    p.near('volRequiredWattsVal', distance ** 2 * 10 ** ((target - sensitivity) / 10), { sensitivity, distance, target }, 1361);
  });
}

// 300 Hz 상한으로 각 축의 최대 차수를 정한다. 고정 차수 절단은 하지 않는다.
function referenceModes(dimensions, nonzero) {
  const c = sound(15);
  const limits = dimensions.map(d => Math.floor(600 * d / c));
  const modes = [];
  for (let x = 0; x <= limits[0]; x++) for (let y = 0; y <= limits[1]; y++) for (let z = 0; z <= limits[2]; z++) {
    const n = [x, y, z];
    if (n.filter(Boolean).length !== nonzero) continue;
    const frequency = c / 2 * Math.hypot(...n.map((v, i) => v / dimensions[i]));
    if (frequency <= 300) modes.push({ n, frequency });
  }
  return modes.sort((a, b) => a.frequency - b.frequency || a.n[0] - b.n[0] || a.n[1] - b.n[1] || a.n[2] - b.n[2]).slice(0, 10);
}

for (const dimensions of [[6, 4, 2.7], [20, 3, 2.5], [30, 18, 3]]) {
  // 축모드 표는 방향마다 1~4차를 보여 준다: f = n * c / (2L).
  test(`acoustics: axial modes order 1-4, room ${dimensions}`, () => {
    const p = page(); tab(p, 'roommodes'); p.input('tempInput', 15);
    ['roomLengthInput', 'roomWidthInput', 'roomHeightInput'].forEach((id, i) => p.input(id, dimensions[i]));
    const rows = p.get('roomModeTable').querySelectorAll('.tempo-row').slice(1);
    assert.equal(rows.length, 4);
    rows.forEach((row, i) => {
      const cells = row.querySelectorAll('.tempo-cell');
      assert.equal(cells[0].textContent, String(i + 1));
      dimensions.forEach((d, axis) => p.near(cells[axis + 1], (i + 1) * sound(15) / (2 * d), { dimensions, order: i + 1, axis }, 1535));
    });
  });
  for (const [kind, count, table, line] of [['tangential', 2, 'tangentialModeTable', 1579], ['oblique', 3, 'obliqueModeTable', 1580]]) {
    test(`acoustics: lowest ten ${kind} modes <=300 Hz, room ${dimensions}`, () => {
      const p = page(); tab(p, 'roommodes'); p.input('tempInput', 15);
      ['roomLengthInput', 'roomWidthInput', 'roomHeightInput'].forEach((id, i) => p.input(id, dimensions[i]));
      const rows = p.get(table).querySelectorAll('.tempo-row').slice(1);
      const actual = [];
      for (const row of rows) {
        const cells = row.querySelectorAll('.tempo-cell');
        actual.push({ n: cells[0].textContent.match(/\d+/g).map(Number), cell: cells[1] });
      }
      const expected = referenceModes(dimensions, count);
      const missing = expected.filter(e => !actual.some(a => String(a.n) === String(e.n)));
      p.checkAll([
        ...expected.filter(e => actual.some(a => String(a.n) === String(e.n))).map(e => () =>
          p.near(actual.find(a => String(a.n) === String(e.n)).cell, e.frequency, { dimensions, kind, mode: e.n }, line)),
        () => {
          assert.equal(actual.length, expected.length,
            `acoustics-calculator.html:${line} 입력=방 ${dimensions} m, 15 C, ${kind} 출력=${actual.length}행 바른값=${expected.length}행`);
          const frequencies = actual.map(a => parseFloat(a.cell.textContent));
          assert.deepEqual(frequencies, [...frequencies].sort((a, b) => a - b));
        },
        () => assert.equal(missing.length, 0,
          `acoustics-calculator.html:${line} 입력=방 ${dimensions} m, 15 C, ${kind} 출력=누락 ${missing.map(m => `(${m.n})`).join('; ')} 바른값=${missing.map(m => `(${m.n}) ${m.frequency.toFixed(1)}Hz`).join('; ')}`),
      ]);
    });
  }
}

for (const [length, width, height, alpha, q] of [[6, 4, 2.7, 0.15, 2], [12, 8, 4, 0.3, 4], [3, 2, 2.5, 0.6, 1]]) {
  test(`acoustics: Sabine RT60 and critical distance ${length},${width},${height}, alpha ${alpha}, Q ${q}`, () => {
    const p = page(); tab(p, 'rt60');
    const inputs = { rt60LengthInput: length, rt60WidthInput: width, rt60HeightInput: height, absorptionAlphaInput: alpha, directivityQInput: q };
    for (const [id, value] of Object.entries(inputs)) p.input(id, value);
    const volume = length * width * height;
    const surface = 2 * (length * width + width * height + length * height);
    const absorption = surface * alpha;
    const rt60 = 0.161 * volume / absorption;
    p.near('rt60VolumeVal', volume, inputs, 1651);
    p.near('rt60SurfaceVal', surface, inputs, 1652);
    p.near('rt60AbsorptionVal', absorption, inputs, 1653);
    p.near('rt60ResultVal', rt60, inputs, 1654);
    p.near('criticalDistVal', 0.057 * Math.sqrt(q * volume / rt60), inputs, 1659);
  });
}

for (const [name, ids] of [
  ['frequency', ['tempInput', 'freqInput', 'noteInput']],
  ['band', ['bandFreqInput', 'qFactorInput']],
  ['delay', ['delayTempInput', 'delayDistInput', 'delayTimeInput']],
  ['volume', ['volRefSplInput', 'volRefDistInput', 'volTargetDistInput', 'volSensitivityInput', 'volPowerDistInput', 'volDesiredSplInput']],
  ['roommodes', ['roomLengthInput', 'roomWidthInput', 'roomHeightInput']],
  ['rt60', ['rt60LengthInput', 'rt60WidthInput', 'rt60HeightInput', 'absorptionAlphaInput', 'directivityQInput']],
]) test(`acoustics: ${name} blank/zero/negative stay finite`, () => {
  for (const id of ids) for (const value of ['', 0, -1]) {
    const p = page(); tab(p, name); p.input(id, value); p.finite({ [id]: value }, 662);
  }
});
