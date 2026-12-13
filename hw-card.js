/* Warqadda natiijada Howlwadaag (Form 1–3): qaabka GHDD (ResultView) – logo-ga dugsiga oo keliya, magacyada Howlwadaag */
(function (g) {
  'use strict';
  // Imtixaanka bilaha: 'Heerka natiijada' + ✓ Gaaray / Hooseeya (go'aanka GUDBAY/HARAY waa final-ka sannadka oo keliya)
  function bille(h) {
    return h.split("Go'aanka natiijada").join('Heerka natiijada').split('>Gudbay<').join('>✓ Gaaray<').split('>Haray<').join('>Hooseeya<')
      .replace(/(Grade guud: <b>[A-F]<\/b>)\s*–\s*/, '$1 ');
  }
  function html(p) {
    const h = base(p); return p && p.exam && p.exam.kind === 'final' ? h : bille(h);
  }
  function base(p) {
    return ResultView.render(p)
      .replace(/<img[^>]*logo-ghdd\.svg[^>]*>/g, '')
      .replace(/ – <\/h2>/g, '</h2>')
      .split('Roll Number').join('ID-ga dugsiga')
      .split('Kaalinta dugsiga (').join('Kaalinta fasalka (')
      .split('Kaalinta guud (').join('Kaalinta Form-ka (')
      .replace(/>Dugsiga</g, '>Fasalka<')
      .split('Ardayda ugu sarreysay Fasalka').join('Ardayda ugu sarreysay fasalka');
  }
  g.HWCard = { html };
})(typeof window !== 'undefined' ? window : globalThis);
