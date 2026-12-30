// Tiny view layer for the prototype: shows the right screen, fills in values and wires up the buttons.
class DCLogic {
  constructor(props) { this.props = props || {}; this.state = {}; }
  setState(next) { Object.assign(this.state, next); this.render(); }
  render() {
    const vals = this.renderVals();
    const get = (path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), vals);
    const fill = (text) => text.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, p) => get(p));
    document.querySelectorAll('[data-if]').forEach((el) => { el.style.display = get(el.dataset.if) ? 'contents' : 'none'; });
    document.querySelectorAll('[data-text]').forEach((el) => { el.textContent = get(el.dataset.text); });
    document.querySelectorAll('[data-style]').forEach((el) => { el.style.cssText = fill(el.dataset.style); });
    document.querySelectorAll('[data-checked]').forEach((el) => { el.checked = !!get(el.dataset.checked); });
    document.querySelectorAll('[data-value]').forEach((el) => { el.value = get(el.dataset.value); });
    ['aria-pressed', 'aria-expanded'].forEach((a) => document.querySelectorAll('[data-' + a + ']').forEach((el) => el.setAttribute(a, String(!!get(el.getAttribute('data-' + a))))));
    this.vals = vals;
    [false, true].forEach((pass) => document.querySelectorAll('[data-ref]').forEach((el) => {
      const shown = el.getClientRects().length > 0;
      if (shown === pass && shown !== !!el.shown) { el.shown = shown; get(el.dataset.ref)(shown ? el : null); }
    }));
  }
  start() {
    const run = (attr) => (e) => {
      const el = e.target.closest('[' + attr + ']');
      if (el) el.getAttribute(attr).split('.').reduce((o, k) => o[k], this.vals)(e);
    };
    document.addEventListener('click', run('data-click'));
    document.addEventListener('change', run('data-change'));
    window.addEventListener('resize', () => this.render());
    this.render();
  }
}
