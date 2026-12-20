// Inject into a page, render with `chrome --headless --dump-dom`, and read the JSON in <pre id="OUT">.
// Lists every text style and every styled box, for an audit of drift against the tokens.
window.addEventListener('load', () => {
  const out = { text: [], box: [] };
  for (const el of document.body.querySelectorAll('*')) {
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    if (r.width === 0) continue;
    const own = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').trim();
    if (own && cs.visibility !== 'hidden')
      out.text.push({ t: own.slice(0, 50), size: cs.fontSize, weight: cs.fontWeight, line: cs.lineHeight, font: cs.fontFamily.split(',')[0], color: cs.color, track: cs.letterSpacing });
    if (cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || cs.boxShadow !== 'none' || cs.borderTopWidth !== '0px' || el.tagName === 'svg')
      out.box.push({ tag: el.tagName, w: Math.round(r.width), h: Math.round(r.height), bg: cs.backgroundColor, radius: cs.borderRadius, shadow: cs.boxShadow, blur: cs.backdropFilter, border: cs.borderTop, pad: cs.padding, stroke: el.tagName === 'svg' ? el.getAttribute('stroke-width') || cs.strokeWidth : '' });
  }
  const pre = document.createElement('pre');
  pre.id = 'OUT';
  pre.textContent = JSON.stringify(out);
  document.body.appendChild(pre);
});
