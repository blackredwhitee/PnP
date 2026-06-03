/* ============================================================
   PnP Consulting — hero "operating system" visual engine
   Three directions: system map / layered framework / op-matrix
   ============================================================ */
(function () {
  'use strict';
  var root = document.getElementById('heroViz');
  if (!root) return;

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SVGNS = 'http://www.w3.org/2000/svg';

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function svgEl(tag) { return document.createElementNS(SVGNS, tag); }

  /* ============================================================
     DIRECTION A — living system map (nodes + pulsing edges)
     ============================================================ */
  var NODES = [
    { id: 'core', x: 50, y: 50, core: true, k: 'СИСТЕМА', v: 'Операционное ядро', meta: 'управление · контур решений' },
    { id: 'proc', x: 19, y: 17, k: 'PROC', v: 'Процессы', meta: 'регламенты · SLA' },
    { id: 'fin',  x: 83, y: 20, k: 'FIN',  v: 'Финансы', meta: 'P&L · бюджет' },
    { id: 'team', x: 11, y: 55, k: 'ORG',  v: 'Команда', meta: 'роли · ответственность' },
    { id: 'data', x: 89, y: 58, k: 'DATA', v: 'Данные', meta: 'метрики · отчётность' },
    { id: 'prod', x: 30, y: 88, k: 'OPS',  v: 'Производство', meta: 'качество · поток' },
    { id: 'mgmt', x: 73, y: 86, k: 'CTRL', v: 'Управление', meta: 'цикл PDCA' }
  ];
  var EDGES = [['core','proc'],['core','fin'],['core','team'],['core','data'],['core','prod'],['core','mgmt'],['proc','team'],['fin','data'],['prod','mgmt']];

  var vizA = el('div', 'viz');
  vizA.dataset.viz = 'system';
  var svgA = svgEl('svg');
  svgA.setAttribute('preserveAspectRatio', 'none');
  vizA.appendChild(svgA);
  var nodeEls = {};
  NODES.forEach(function (n, i) {
    var d = el('div', 'node' + (n.core ? ' node--core' : ''));
    d.style.left = n.x + '%';
    d.style.top = n.y + '%';
    d.innerHTML = '<div class="node__k">' + n.k + '</div><div class="node__v">' + n.v + '</div>' +
      (n.meta ? '<div class="node__meta">' + n.meta + '</div>' : '');
    if (!reduced && !n.core) {
      d.classList.add('float');
      d.style.setProperty('--dur', (5.5 + (i % 4) * 0.9).toFixed(1) + 's');
      d.style.animationDelay = (-i * 0.7).toFixed(1) + 's';
    }
    vizA.appendChild(d);
    nodeEls[n.id] = { def: n, el: d };
  });

  function layoutA() {
    var r = root.getBoundingClientRect();
    var W = r.width, H = r.height || 460;
    svgA.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    // clear
    while (svgA.firstChild) svgA.removeChild(svgA.firstChild);
    var pos = {};
    NODES.forEach(function (n) { pos[n.id] = { x: n.x / 100 * W, y: n.y / 100 * H }; });
    EDGES.forEach(function (e, i) {
      var a = pos[e[0]], b = pos[e[1]];
      var path = svgEl('path');
      var id = 'edgeA' + i;
      path.setAttribute('id', id);
      path.setAttribute('d', 'M' + a.x + ',' + a.y + ' L' + b.x + ',' + b.y);
      path.setAttribute('class', 'edge');
      path.setAttribute('vector-effect', 'non-scaling-stroke');
      svgA.appendChild(path);
      if (!reduced && e[0] === 'core') {
        var dot = svgEl('circle');
        dot.setAttribute('r', '3');
        dot.setAttribute('class', 'pulse-dot');
        var anim = svgEl('animateMotion');
        anim.setAttribute('dur', (2.6 + i * 0.35).toFixed(2) + 's');
        anim.setAttribute('repeatCount', 'indefinite');
        anim.setAttribute('begin', (i * 0.5).toFixed(2) + 's');
        var mp = svgEl('mpath');
        mp.setAttributeNS('http://www.w3.org/1999/xlink', 'href', '#' + id);
        anim.appendChild(mp);
        dot.appendChild(anim);
        svgA.appendChild(dot);
      }
    });
  }

  /* ============================================================
     DIRECTION B — layered framework / dashboard cards
     ============================================================ */
  var vizB = el('div', 'viz');
  vizB.dataset.viz = 'layers';
  vizB.hidden = true;
  vizB.innerHTML =
    '<div class="layercard" style="left:2%;top:6%;width:60%;z-index:3">' +
      '<div class="layercard__hd"><b>Панель управления</b><span>LIVE</span></div>' +
      '<div class="kpis">' +
        '<div><div class="k">Прибыль</div><div class="v">+38%</div></div>' +
        '<div><div class="k">Опер. нагрузка</div><div class="v">−60%</div></div>' +
        '<div><div class="k">Маржа</div><div class="v">24.6%</div></div>' +
        '<div><div class="k">Циклы PDCA</div><div class="v">12/12</div></div>' +
      '</div>' +
    '</div>' +
    '<div class="layercard" style="right:0;top:30%;width:46%;z-index:5">' +
      '<div class="layercard__hd"><b>Динамика прибыли</b><span>Q1–Q4</span></div>' +
      '<div class="spark">' +
        '<i style="height:34%"></i><i style="height:46%"></i><i style="height:40%"></i><i style="height:58%"></i>' +
        '<i style="height:66%"></i><i style="height:60%"></i><i style="height:78%"></i><i style="height:92%"></i>' +
      '</div>' +
    '</div>' +
    '<div class="layercard" style="left:8%;bottom:5%;width:56%;z-index:4">' +
      '<div class="layercard__hd"><b>Внедрение системы</b><span>5 контуров</span></div>' +
      '<div style="padding:6px 0 12px">' +
        '<div style="display:flex;justify-content:space-between;font-size:11px;color:var(--d-soft);padding:2px 14px"><span>Процессы</span><span>92%</span></div><div class="bar"><i style="--w:92%"></i></div>' +
        '<div style="display:flex;justify-content:space-between;font-size:11px;color:var(--d-soft);padding:2px 14px"><span>Управление</span><span>74%</span></div><div class="bar"><i style="--w:74%"></i></div>' +
        '<div style="display:flex;justify-content:space-between;font-size:11px;color:var(--d-soft);padding:2px 14px"><span>Финансы</span><span>61%</span></div><div class="bar"><i style="--w:61%"></i></div>' +
      '</div>' +
    '</div>';
  if (!reduced) {
    var cards = vizB.querySelectorAll('.layercard');
    cards.forEach(function (c, i) {
      c.classList.add('float');
      c.style.setProperty('--dur', (6 + i * 1.1).toFixed(1) + 's');
      c.style.animationDelay = (-i * 1.3).toFixed(1) + 's';
    });
  }

  /* ============================================================
     DIRECTION C — operating-model matrix
     ============================================================ */
  var vizC = el('div', 'viz');
  vizC.dataset.viz = 'matrix';
  vizC.hidden = true;
  var rows = [
    { lab: 'Стратегия', cells: ['node:Цель', 'on', '', 'on'] },
    { lab: 'Процессы',  cells: ['on', 'node:Поток', 'on', ''] },
    { lab: 'Финансы',   cells: ['', 'on', 'node:P&L', 'on'] },
    { lab: 'Команда',   cells: ['on', '', 'on', 'node:Роли'] }
  ];
  var mWrap = el('div', 'matrix');
  // column header
  var head = el('div', 'matrix__row');
  head.appendChild(el('div', 'matrix__lab', ''));
  ['Q1', 'Q2', 'Q3', 'Q4'].forEach(function (q) {
    var h = el('div'); h.style.cssText = 'font-family:var(--mono);font-size:10px;text-align:center;color:var(--d-faint);letter-spacing:.1em';
    h.textContent = q; head.appendChild(h);
  });
  mWrap.appendChild(head);
  rows.forEach(function (r) {
    var row = el('div', 'matrix__row');
    row.appendChild(el('div', 'matrix__lab', r.lab));
    r.cells.forEach(function (c) {
      if (c.indexOf('node:') === 0) row.appendChild(el('div', 'cell cell--node', c.slice(5)));
      else if (c === 'on') row.appendChild(el('div', 'cell cell--on', '●'));
      else row.appendChild(el('div', 'cell', '·'));
    });
    mWrap.appendChild(row);
  });
  vizC.appendChild(mWrap);

  root.appendChild(vizA);
  root.appendChild(vizB);
  root.appendChild(vizC);

  // animate matrix cells "lighting up" in sequence when visible
  function animateMatrix() {
    if (reduced) return;
    var ons = vizC.querySelectorAll('.cell--on');
    ons.forEach(function (c, i) {
      c.style.opacity = '.25';
      setTimeout(function () { c.style.transition = 'opacity .5s'; c.style.opacity = '1'; }, 220 * i + 120);
    });
  }

  /* ---- layout + resize ---- */
  layoutA();
  if ('ResizeObserver' in window) {
    var ro = new ResizeObserver(function () { layoutA(); });
    ro.observe(root);
  } else {
    window.addEventListener('resize', layoutA);
  }

  /* ---- public API: switch direction ---- */
  var VIZ = { system: vizA, layers: vizB, matrix: vizC };
  window.PnP = window.PnP || {};
  window.PnP.setHero = function (dir) {
    Object.keys(VIZ).forEach(function (k) { VIZ[k].hidden = (k !== dir); });
    if (dir === 'system') layoutA();
    if (dir === 'matrix') animateMatrix();
  };
  window.PnP.setFramework = function (variant) {
    var sec = document.querySelector('[data-fw-host]');
    if (sec) sec.dataset.fw = variant; // 'roadmap' | 'vertical'
  };
  window.PnP.setAccent = function (hex) {
    document.documentElement.style.setProperty('--accent', hex);
  };
  window.PnP.setMotion = function (on) {
    document.documentElement.classList.toggle('no-motion', !on);
  };
})();
