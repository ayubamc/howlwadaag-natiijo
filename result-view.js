/* Muuqaalka natiijada ardayga (bogga dadweynaha iyo maamulka labadaba) */
(function (root) {
  'use strict';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ord = (n) => (n == null ? '–' : n + (n === 1 ? 'aad' : 'aad'));

  function scoreCell(s) {
    if (s.code === 'ABS') return '<span class="chip warn">Maqan</span>';
    if (s.code === 'X') return '<span class="chip bad" title="Qish – waxaa loo xisaabiyay 0">🚫 Qish (0)</span>';
    if (s.code === 'HELD') return '<span class="chip" style="background:#eef2f7;color:#475467" title="Maaddadan natiijadeeda waa la hakiyay – wadarta iyo celceliska kuma jirto">⏸ La hakiyay</span>';
    return s.score == null ? '–' : esc(s.score);
  }

  function render(p, opts) {
    opts = opts || {};
    const st = p.student, r = p.result, ex = p.exam, a = p.advice;
    const tone = r.tone;
    const weakList = r.weak.map((w) => `<li><b>${esc(w.name)}</b> (${w.code === 'ABS' ? 'Maqan' : w.code === 'X' ? 'Qish – 0' : esc(w.score)})</li>`).join('');
    const strongList = r.strong.map((w) => `<li><b>${esc(w.name)}</b> (${esc(w.score)})</li>`).join('');
    const rows = r.scores.map((s, i) => {
      const low = s.code === 'ABS' || s.code === 'X' || (s.score != null && s.pass === false);
      return `<tr class="${low ? 'low' : ''}${r.bestN && !s.counted ? ' nc' : ''}"><td class="n muted">${i + 1}</td><td>${esc(s.name)}${r.bestN && s.counted ? ' <b title="Waa lagu xisaabiyay" style="color:#d99a1e">★</b>' : ''}</td><td class="sc">${scoreCell(s)}</td><td class="gr">${s.grade ? `<b>${esc(s.grade)}</b>` : '–'}</td><td>${s.pass === true ? '<span class="chip good">Gudbay</span>' : s.pass === false ? '<span class="chip bad">Haray</span>' : ''}</td></tr>`;
    }).join('') + (r.att ? (() => { const a = r.att, d = Number(a.days) || 0, L = Number(a.limit) || 4, ded = Math.abs(Number(a.ded) || 0);
      // 13aad: Attendance – jaridda maqnaanshaha (si ardaygu u fahmo sida wadarta ku timid)
      const c = ded > 0 ? ['#b42318', '<span class="chip bad">✗ Jarid</span>'] : d > 0 ? ['#9a5b00', `<span class="chip warn">⚠ Xadka: ${L}</span>`] : ['#067647', '<span class="chip good">✓</span>'];
      return `<tr class="${ded > 0 ? 'low' : ''}"><td class="n muted">${r.scores.length + 1}</td><td>Attendance <span class="muted">(${d} maalmood maqan)</span></td><td class="sc" style="color:${c[0]};font-weight:700">${ded > 0 ? '−' + ded.toFixed(2) : '0.00'}</td><td class="gr"></td><td>${c[1]}</td></tr>`; })() : '');
    const gradeKey = (ex.grades || []).map((g, i, arr) => `<b>${esc(g.g)}</b> ${g.min}–${i === 0 ? 100 : arr[i - 1].min - 1}`).join(' · ');
    const sat = r.status === 'PASS' || r.status === 'FAIL';
    return `
<div class="result-sheet">
  <div class="rs-head">
    <div class="rs-logos"><img class="rs-logo ghdd" src="logo-ghdd.svg" alt="GHDD">${st.logo ? `<img class="rs-logo" src="${st.logo}" alt="">` : ''}</div>
    <div class="org">${esc(ex.orgName)}</div>
    <h2>${esc(ex.examTitle)} – ${esc(st.year)}</h2>
    <div class="small" style="opacity:.85;margin-top:4px">WARQADDA NATIIJADA ARDAYGA</div>
  </div>
  <div class="rs-body">
    <div class="rs-id">
      <div><small>Roll Number</small><b class="mono">${esc(st.roll)}</b></div>
      <div><small>Jinsiga</small><b>${esc(st.gender || '–')}</b></div>
      <div class="wide"><small>Magaca ardayga</small><b>${esc(st.name)}</b></div>
      <div class="wide"><small>Magaca hooyada</small><b>${esc(st.mother)}</b></div>
      <div class="wide"><small>Dugsiga</small><b>${esc(st.school)}</b></div>
    </div>
    ${r.att ? (() => { const a = r.att, d = Number(a.days) || 0, L = Number(a.limit) || 4, per = Number(a.per) || 0, ded = Math.abs(Number(a.ded) || 0);
      // 📅 Maqnaanshaha fasalka: tirada maalmaha (xadka) – digniin ka hor inta aan dhibco laga jarin
      const st2 = ded > 0 ? ['#fdecea', '#b42318', `✗ Jarid: −${ded.toFixed(2)} dhibcood (${d} × ${per})`] : d > 0 ? ['#fff4d6', '#9a5b00', `✓ Weli dhibco lagaama jarin.<br>⚠ ${L - d} maalmood oo kale haddii aad maqnaato, ${per} dhibcood ayaa maalintii lagaa jarayaa.`] : ['#e7f6ec', '#067647', '✓ Mahadsanid!'];
      return `<div style="background:${st2[0]};color:${st2[1]};border-radius:12px;padding:10px 12px;margin:10px 0;font-size:14px"><b>📅 Maqnaanshaha fasalka: ${d} maalmood maqan · xadka ${L}</b><div style="margin-top:3px">${st2[2]}</div></div>`; })() : ''}
    <div class="verdict ${tone}">
      <div>
        <div class="small muted">Go'aanka natiijada</div>
        <div class="big">${esc(r.statusLabel)}</div>
        ${sat && r.minPass ? `<div class="small">Maaddooyinka la gudbay: <b style="color:${r.passedN >= r.minPass ? '#0a7d14' : '#c22f2f'}">${esc(r.passedN)}</b> / ugu yaraan ${esc(r.minPass)}${r.passedN < r.minPass ? ' – ma gaarin shuruudda' : ''}</div>` : ''}
        ${sat && r.grade ? `<div class="small">Grade guud: <b>${esc(r.grade)}</b> – ${esc(r.gradeLabel)}</div>` : ''}
      </div>
      ${sat ? `<div class="nums"><div class="small muted">Wadarta</div><b>${esc(r.total)}</b><span class="muted"> / ${esc(r.max)}</span><div class="small">Celcelis: <b>${esc(r.avg)}%</b></div></div>` : ''}
    </div>
    ${r.rankAll ? `<div class="rank-row">
      <div class="stat"><div class="v">${ord(r.rankSchool)}</div><div class="l">Kaalinta dugsiga (${esc(r.countSchool)} arday)</div></div>
      <div class="stat"><div class="v">${ord(r.rankAll)}</div><div class="l">Kaalinta guud (${esc(r.countAll)} arday)</div></div>
    </div>` : ''}
    <div class="tbl-wrap"><table class="tbl subj-tbl">
      <thead><tr><th class="n">#</th><th>Maaddada</th><th style="text-align:center">Dhibcaha</th><th style="text-align:center">Grade</th><th>Xaaladda</th></tr></thead>
      <tbody>${rows}</tbody>
      ${sat ? `<tfoot><tr><td></td><td><b>Wadarta</b></td><td class="sc">${esc(r.total)} / ${esc(r.max)}${r.att && Math.abs(Number(r.att.ded) || 0) > 0 ? `<div style="font-weight:400;font-size:11px;color:#b42318;white-space:nowrap">${esc(r.att.raw != null ? r.att.raw : Math.round((Number(r.total) + Math.abs(Number(r.att.ded))) * 100) / 100)} − ${esc(Math.abs(Number(r.att.ded)).toFixed(2))} = ${esc(r.total)}${r.att.raw != null && r.att.raw - Math.abs(Number(r.att.ded)) < 0 ? ' (ugu yaraan 0)' : ''}</div>` : ''}</td><td class="gr"><b>${esc(r.grade || '')}</b></td><td><b>${esc(r.avg)}%</b></td></tr></tfoot>` : ''}
    </table></div>
    ${r.bestN ? `<div class="small" style="margin:6px 2px 0;color:#5b6676">★ Wadarta iyo celceliska waxaa lagu xisaabiyay <b>${esc(r.bestN)}-da maaddo ee ugu dhibcaha badan</b> (sida imtixaanka qaranka). Maaddooyinka kale (midab khafiif ah) lama xisaabin.</div>` : ''}
    ${sat ? `<div class="advice">
      <h3>Talo iyo tilmaan</h3>
      <p>${esc(a.message)}</p>
      ${strongList ? `<h3>${esc(a.strongTitle)}</h3><ul>${strongList}</ul>` : ''}
      ${weakList ? `<h3>${esc(a.weakTitle)}</h3><ul>${weakList}</ul>` : ''}
      ${a.parentNote ? `<div class="note">${esc(a.parentNote)}</div>` : ''}
    </div>` : r.status === 'WITHHELD' ? `<div class="banner warn" style="margin-top:14px">Natiijadan waa la hakiyay. Fadlan la xiriir xafiiska ${esc(ex.orgShort || 'GHDD')}.</div>` : ''}
    ${p.top3 && p.top3.length ? `<div class="top3 no-print">
      <h3>🏆 Hambalyo! Ardayda ugu sarreysay ${esc(st.school)}</h3>
      ${p.top3.map((t) => `<div class="t3 m${t.rank}${t.me ? ' me' : ''}"><span class="md">${['🥇', '🥈', '🥉'][t.rank - 1] || ''}</span><div class="nm"><b>${esc(t.name)}</b>${t.me ? ' <span class="you">Adiga!</span>' : ''}<div class="small muted">Kaalinta ${ord(t.rank)}</div></div><div class="sc"><b>${esc(t.avg)}%</b>${t.grade ? `<div class="small">Grade ${esc(t.grade)}</div>` : ''}</div></div>`).join('')}
      <p class="small" style="margin:8px 2px 0">${p.top3.some((t) => t.me) ? '🎉 Waad ku mahadsan tahay dadaalkaaga – sii wad!' : '💪 Adiguna waad gaari kartaa – dadaal, waqtigaaga ka faa\'iideyso, ku dayo ardaydan.'}</p>
    </div>` : ''}
    <div class="grade-key">Nidaamka grade-ka: ${gradeKey}. Dhibcaha gudbitaanka maaddo: ${esc(ex.passMark)}%.</div>
    ${opts.footer || ''}
  </div>
</div>`;
  }

  root.ResultView = { render, esc };
})(typeof self !== 'undefined' ? self : this);
