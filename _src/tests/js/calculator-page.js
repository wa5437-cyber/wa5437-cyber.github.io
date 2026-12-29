const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const decode = s => s.replace(/&(?:amp|lt|gt|quot|#39|nbsp);/g, x =>
  ({ '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ' })[x]);

class Element {
  constructor(tag, attrs = {}) {
    this.tagName = tag;
    this.attrs = attrs;
    this.children = [];
    this.parent = null;
    this.listeners = {};
    this.style = {};
    for (const part of (attrs.style || '').split(';')) {
      const [key, value] = part.split(':');
      if (key && value) this.style[key.trim()] = value.trim();
    }
    this.dataset = {};
    for (const [key, value] of Object.entries(attrs)) {
      if (key.startsWith('data-')) this.dataset[key.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = value;
    }
    this.value = attrs.value || '';
    this.disabled = 'disabled' in attrs;
    this.width = 300;
    this.height = 150;
    this.classList = {
      toggle: (name, force) => {
        const set = new Set(this.className.split(/\s+/).filter(Boolean));
        const on = force === undefined ? !set.has(name) : force;
        if (on) set.add(name); else set.delete(name);
        this.className = [...set].join(' ');
        return on;
      },
      add: name => this.classList.toggle(name, true),
      remove: name => this.classList.toggle(name, false),
      contains: name => this.className.split(/\s+/).includes(name),
    };
  }
  get className() { return this.attrs.class || ''; }
  set className(value) { this.attrs.class = value; }
  get textContent() { return this.children.map(c => typeof c === 'string' ? c : c.textContent).join(''); }
  set textContent(value) { this.children = [String(value)]; }
  set innerHTML(value) { this.children = []; parse(String(value), this); }
  get innerHTML() { return this.textContent; }
  appendChild(child) { child.parent = this; this.children.push(child); return child; }
  remove() { this.parent.children = this.parent.children.filter(c => c !== this); this.parent = null; }
  addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); }
  dispatchEvent(event) {
    event.target = this;
    event.currentTarget = this;
    for (const fn of this.listeners[event.type] || []) fn.call(this, event);
    return true;
  }
  click() { if (!this.disabled) this.dispatchEvent({ type: 'click' }); }
  querySelectorAll(selector) {
    const parts = selector.trim().split(/\s+/);
    const matches = (el, part) => {
      const tag = part.match(/^[\w-]+/);
      if (tag && el.tagName !== tag[0]) return false;
      for (const m of part.matchAll(/([.#])([\w-]+)|\[([\w-]+)(?:=["']?([^\]"']+)["']?)?\]/g)) {
        if (m[1] === '#' && el.attrs.id !== m[2]) return false;
        if (m[1] === '.' && !el.classList.contains(m[2])) return false;
        if (m[3] && (!(m[3] in el.attrs) || (m[4] !== undefined && el.attrs[m[3]] !== m[4]))) return false;
      }
      return true;
    };
    const result = [];
    const walk = root => {
      for (const child of root.children) {
        if (typeof child === 'string') continue;
        if (matches(child, parts[parts.length - 1])) {
          let ancestor = child.parent;
          let i = parts.length - 2;
          while (i >= 0 && ancestor) {
            if (matches(ancestor, parts[i])) i--;
            ancestor = ancestor.parent;
          }
          if (i < 0) result.push(child);
        }
        walk(child);
      }
    };
    walk(this);
    return result;
  }
  querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
  getBoundingClientRect() { return { width: 600, height: 240 }; }
  getContext() {
    // 그림만 무시한다. 계산과 DOM 갱신은 원본 스크립트가 수행한다.
    if (this.context) return this.context;
    this.canvasText = [];
    const ctx = {
      measureText: text => ({ width: String(text).length * 7 }),
      clearRect: () => { this.canvasText = []; },
      fillText: text => this.canvasText.push(String(text)),
    };
    for (const name of ['fillRect', 'beginPath', 'moveTo', 'lineTo', 'stroke', 'fill', 'arc', 'setLineDash']) ctx[name] = () => {};
    this.context = ctx;
    return this.context;
  }
}

function parse(html, root) {
  const stack = [root];
  const voids = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
  for (const token of html.match(/<!--[\s\S]*?-->|<![^>]*>|<[^>]*>|[^<]+/g) || []) {
    if (token.startsWith('<!')) continue;
    if (token.startsWith('</')) {
      const tag = token.slice(2, -1).trim().toLowerCase();
      for (let i = stack.length - 1; i > 0; i--) {
        if (stack[i].tagName === tag) { stack.length = i; break; }
      }
    } else if (token.startsWith('<')) {
      const tag = token.match(/^<([\w-]+)/);
      if (!tag) throw new Error(`Unsupported HTML: ${token}`);
      const attrs = {};
      for (const m of token.slice(tag[0].length, -1).matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
        attrs[m[1]] = decode(m[2] ?? m[3] ?? m[4] ?? '');
      }
      const el = new Element(tag[1].toLowerCase(), attrs);
      stack[stack.length - 1].appendChild(el);
      if (!voids.has(el.tagName) && !token.endsWith('/>')) stack.push(el);
    } else stack[stack.length - 1].children.push(decode(token));
  }
}

function loadPage(file) {
  assert.ok(['electrical-calculator.html', 'acoustics-calculator.html', 'delay-calculator.html'].includes(file));
  const html = fs.readFileSync(path.join(__dirname, '../../..', file), 'utf8');
  const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi)];
  const last = scripts[scripts.length - 1];
  assert.ok(last && !/^<script\b[^>]*\bsrc=/i.test(last[0]), '마지막 script는 인라인이어야 한다');
  const document = new Element('document');
  parse(html.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>|<style\b[^>]*>[\s\S]*?<\/style\s*>/gi, ''), document);
  document.getElementById = id => document.querySelectorAll('[id]').find(el => el.attrs.id === id) || null;
  document.createElement = tag => new Element(tag);
  // 번역 자료만 JSON으로 읽으며 외부 스크립트는 실행하지 않는다.
  const dataScript = scripts.find(s => /window\.I18N_DATA\s*=/.test(s[1]));
  const data = dataScript ? JSON.parse(dataScript[1].match(/window\.I18N_DATA\s*=\s*([\s\S]*);\s*$/)[1]) : {};
  const window = new Element('window');
  window.devicePixelRatio = 1;
  window.i18n = {
    t: key => data[key]?.ko || key,
    tpl: (key, values) => (data[key]?.ko || key).replace(/\{(\w+)\}/g, (_, k) => values[k]),
  };
  // 브라우저의 id 기반 window 이름 접근도 재현한다.
  for (const el of document.querySelectorAll('[id]')) {
    if (!(el.attrs.id in window)) Object.defineProperty(window, el.attrs.id, { get: () => document.getElementById(el.attrs.id) });
  }
  window.window = window;
  window.document = document;
  window.requestAnimationFrame = fn => fn();
  const lineOffset = html.slice(0, last.index + last[0].indexOf('>') + 1).split('\n').length - 1;
  vm.runInNewContext(last[1], window,
    { filename: file, lineOffset, timeout: 2000 });
  const get = target => {
    if (typeof target !== 'string') return target;
    const el = document.getElementById(target) || document.querySelector(target);
    assert.ok(el, `찾을 수 없는 요소: ${target}`);
    return el;
  };
  const shown = target => { const el = get(target); return el.tagName === 'input' ? String(el.value) : el.textContent.trim(); };
  return {
    document, get, shown,
    checkAll(checks) {
      const failures = [];
      for (const check of checks) {
        try { check(); } catch (error) {
          if (error.code !== 'ERR_ASSERTION') throw error;
          failures.push(error.message);
        }
      }
      assert.equal(failures.length, 0, failures.join('\n'));
    },
    input(target, value) {
      const el = get(target);
      assert.equal(el.disabled, false, `비활성 입력칸: ${target}`);
      el.value = String(value);
      el.dispatchEvent({ type: 'input' });
    },
    click: target => get(target).click(),
    near(target, expected, inputs, line) {
      const actual = shown(target);
      const match = actual.replace(/,/g, '').replace(/−/g, '-').replace(/^→\s*/, '').match(/^([+-]?\d+(?:\.(\d+))?)(?:\s*(?:ms|m\/s|ft\/s|Hz|°|s))?$/);
      const tolerance = match ? 0.5 * 10 ** -(match[2] || '').length : 0;
      assert.ok(match && Number.isFinite(expected) && Math.abs(Number(match[1]) - expected) <= tolerance + Number.EPSILON * Math.max(1, Math.abs(expected)) * 4,
        `${file}:${line} 입력=${JSON.stringify(inputs)} 출력(${typeof target === 'string' ? target : target.attrs.class})=${JSON.stringify(actual)} 바른값=${expected} 허용오차=${tolerance}`);
    },
    finite(inputs, line) {
      for (const el of document.querySelectorAll('input').concat(document.querySelectorAll('[id]'))) {
        const actual = el.tagName === 'input' ? String(el.value) : el.textContent;
        assert.ok(!/NaN|[+-]?Infinity/.test(actual), `${file}:${line} 입력=${JSON.stringify(inputs)} 출력=${actual.trim()} 바른값=유한한 수 또는 오류 표시`);
      }
      for (const canvas of document.querySelectorAll('canvas')) {
        assert.ok(!/NaN|[+-]?Infinity/.test((canvas.canvasText || []).join(' ')),
          `${file}:${line} 입력=${JSON.stringify(inputs)} 출력(canvas ${canvas.attrs.id})=${canvas.canvasText} 바른값=유한한 수 또는 오류 표시`);
      }
    },
  };
}

module.exports = { loadPage };
