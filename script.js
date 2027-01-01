const $ = s => document.querySelector(s);
const plants = [1, 3, 5, 2].map(n => `assets/plant-${n}.png`);

$('.burger').onclick = e =>
  e.currentTarget.setAttribute('aria-expanded', $('nav').classList.toggle('open'));

let h = 0;
$('.next').onclick = () => {
  h = (h + 1) % 3;
  $('.slide').src = plants[h];
  document.querySelectorAll('.dots i').forEach((d, i) => d.classList.toggle('on', i === h));
};

let s = 0;
const show = step => {
  s = (s + step + 4) % 4;
  $('.o2img').src = plants[s];
  $('.count').textContent = `0${s + 1}/04`;
};
$('.prev').onclick = () => show(-1);
$('.nxt').onclick = () => show(1);

$('form').onsubmit = e => {
  e.preventDefault(); // à remplacer par l'envoi réel
  e.target.reset();
};

// ===== Formes des cartes (valeurs issues de Figma) =====
const W = '#fff', K = '#000';
// r: rayon, sw: épaisseur, wave: creux du haut, m: [a,b,c] axe du dégradé, s: [position, couleur, opacité]
const card = { r: 77, sw: 2, m: [.445, .71, -.077], s: [[0, W, .2], [.52, K, 0], [1, W, .2]] };
const styles = [
  ['.grid .card:not(.review), .feature', { ...card, wave: 28, fill: true }],
  ['.review', { ...card, wave: 21, fill: true }],
  ['.trend', { r: 151, sw: 2, m: [.583, .598, -.101], s: [[0, W, .27], [.615, W, 0], [1, W, .33]] }],
  ['.best', { r: 92, sw: 3, m: [.867, .181, -.026], s: [[0, W, .44], [.385, K, 0], [1, W, .33]] }],
  ['.quote', { r: 45, sw: 2, m: [.768, .252, -.019], s: [[0, W, .42], [.526, W, 0], [1, W, .2]] }]
];

let uid = 0;
styles.forEach(([selector, o]) => document.querySelectorAll(selector).forEach(el => {
  const id = `grad${uid++}`;
  el.insertAdjacentHTML('afterbegin', `<svg class="shape" aria-hidden="true">
    <linearGradient id="${id}" gradientUnits="userSpaceOnUse">
    ${o.s.map(([p, c, a]) => `<stop offset="${p}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}
    </linearGradient>
    <path fill="${o.fill ? '#ffffff0d' : 'none'}" stroke="url(#${id})" stroke-width="${o.sw}"/></svg>`);
  const svg = el.firstElementChild;

  new ResizeObserver(() => {
    const { width: w, height: h } = svg.getBoundingClientRect();
    const r = Math.min(o.r, w * .15, h / 2), d = o.sw / 2;
    const x = w - d, y = h - d;
    const dip = o.wave ? o.wave * Math.min(1, w / 512) : 0;
    const top = o.wave
      ? `C${d} ${r * .35} ${r * .45} ${d} ${r} ${dip * .25} C${w * .27} ${dip * .6} ${w * .37} ${dip} ${w / 2} ${dip}
         C${w * .63} ${dip} ${w * .73} ${dip * .6} ${w - r} ${dip * .25} C${w - r * .45} ${d} ${x} ${r * .35} ${x} ${r}`
      : `Q${d} ${d} ${r} ${d} H${w - r} Q${x} ${d} ${x} ${r}`;
    svg.querySelector('path').setAttribute('d',
      `M${d} ${r} ${top} V${h - r} Q${x} ${y} ${w - r} ${y} H${r} Q${d} ${y} ${d} ${h - r}Z`);

    const [a, b, c] = o.m, gx = a / w, gy = b / h, n = gx * gx + gy * gy;
    const g = svg.querySelector('linearGradient');
    g.setAttribute('x1', -c * gx / n); g.setAttribute('y1', -c * gy / n);
    g.setAttribute('x2', (1 - c) * gx / n); g.setAttribute('y2', (1 - c) * gy / n);
  }).observe(el);
}));