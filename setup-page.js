/* Customer settings page shared by the B99 and A-Ride spec sheets.
   The settings travel inside the link itself (after the #), so nothing is uploaded or stored on the site. */
(function () {
  var BRANDS = {
    b99: { name: 'B99', full: 'B99 Suspension', phone: '815-721-0236', page: 'b99-setup.html',
      c: { bg: '#d6d6d6', dark: '#0b0b0b', light: '#f5f5f5', mute: '#bdbdbd', sub: '#555555', rule: '#3a3a3a', accent: '#f6e600', val: '#fff200', head: '#ffffff' } },
    aride: { name: 'A-Ride', full: 'A-Ride Suspension', phone: '562-480-6537', page: 'a-ride-setup.html',
      c: { bg: '#c7cfd9', dark: '#13294b', light: '#f5f6f8', mute: '#b9c6da', sub: '#4a5a70', rule: '#34507d', accent: '#f2b705', val: '#ffffff', head: '#f2b705' } }
  };
  var CSS = `
.rp,.rp *{box-sizing:border-box}
.rp{background:var(--r-bg);color:var(--r-dark);font-family:'Archivo',system-ui,sans-serif;font-size:16px;line-height:1.4;max-width:560px;margin:0 auto;padding:20px max(16px,env(safe-area-inset-right,0px)) 32px max(16px,env(safe-area-inset-left,0px));display:flex;flex-direction:column;gap:16px}
.rp .top{display:flex;justify-content:space-between;align-items:center;gap:10px;background:var(--r-dark);border-radius:4px;padding:10px 14px}
.rp .logo img{display:block;width:150px;height:auto}
.rp .logo{font-family:'Anton',Impact,'Arial Narrow',sans-serif;font-size:24px;letter-spacing:.02em;color:#f2b705;white-space:nowrap}
.rp .logo span{color:#6fa8f5}
.rp .id{font-size:12px;font-weight:600;color:var(--r-mute);white-space:nowrap}
.rp .board{background:var(--r-dark);color:#fff;border-radius:4px;border:6px solid var(--r-light);padding:14px 16px;display:flex;flex-direction:column;gap:10px}
.rp .riderb{padding:18px;gap:6px}
.rp .lab{font-size:12px;font-weight:600;letter-spacing:.14em;color:var(--r-mute)}
.rp .name{font-family:'Anton',Impact,sans-serif;color:var(--r-val);font-size:clamp(40px,14vw,56px);line-height:1;text-transform:uppercase;overflow-wrap:anywhere}
.rp .bikeline{margin-top:4px;font-size:18px;font-weight:600}
.rp .tiles{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:8px}
.rp .tile{background:var(--r-light);border-radius:4px;padding:10px 12px;min-width:0}
.rp .tile span{display:block;font-size:12px;font-weight:600;color:var(--r-sub)}
.rp .tile b{display:block;font-weight:800;font-size:18px}
.rp .bhead{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
.rp .bhead .t{font-family:'Anton',Impact,sans-serif;font-size:30px;color:var(--r-head)}
.rp .bhead .m{font-size:14px;font-weight:600;color:var(--r-mute)}
.rp .bigs{display:grid;gap:10px}
.rp .big{border-top:2px solid var(--r-rule);padding-top:6px;min-width:0}
.rp .big span{display:block;font-size:13px;color:var(--r-mute);font-weight:800;letter-spacing:.02em}
.rp .big b{display:block;font-family:'Anton',Impact,sans-serif;font-weight:400;font-size:38px;line-height:1.15;color:var(--r-val)}
.rp .big small{display:block;font-size:13px;font-weight:600;color:#fff}
.rp .rows{display:grid;grid-template-columns:auto auto;row-gap:8px;column-gap:10px;font-size:17px;border-top:2px solid var(--r-rule);padding-top:10px}
.rp .rows span{color:var(--r-mute);font-weight:600}
.rp .rows b{text-align:right;color:var(--r-val)}
.rp .low{align-self:flex-start;background:var(--r-accent);color:var(--r-dark);font-weight:800;font-size:15px;padding:5px 10px;border-radius:3px}
.rp .bnote{font-size:16px;line-height:1.45;white-space:pre-line;overflow-wrap:anywhere}
.rp .bnote span{display:block;font-size:12px;font-weight:600;letter-spacing:.14em;color:var(--r-accent);margin-bottom:4px}
.rp .how{font-size:14px;color:var(--r-dark);margin:0}
.rp .book{display:flex;align-items:center;justify-content:center;min-height:56px;background:var(--r-dark);color:var(--r-accent);border-radius:4px;font-family:'Anton',Impact,sans-serif;font-size:22px;letter-spacing:.04em;text-decoration:none;text-align:center;padding:0 12px}`;

  // order matters: links already sent rely on it, so only ever add to the end
  var KEYS = ['name','date','bike','weight','air','fComp','fCompU','fReb','fRebU','fRate','fPre','fOil','fOilU','fAir','fHeight','fLow','fLowAmt','sHsc','sLsc','sReb','sRate','sPre','sSag','sLow','sLowAmt','notes','sHscU','sLscU','sRebU'];

  function encode(d) {
    var a = KEYS.map(function (k) { return d[k] || ''; });
    while (a.length && !a[a.length - 1]) a.pop();
    var bin = ''; new TextEncoder().encode(JSON.stringify(a)).forEach(function (b) { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decode(s) {
    try {
      var bin = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
      var a = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, function (c) { return c.charCodeAt(0); })));
      if (!Array.isArray(a)) return null;
      var d = {}; KEYS.forEach(function (k, i) { d[k] = a[i] == null ? '' : String(a[i]); }); return d;
    } catch (e) { return null; }
  }
  function link(brand, d) { return new URL(BRANDS[brand].page, location.href).href.split('#')[0] + '#' + encode(d); }

  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }

  function render(brand, d, root) {
    var B = BRANDS[brand];
    if (!document.getElementById('rp-css')) { var st = el('style'); st.id = 'rp-css'; st.textContent = CSS; document.head.appendChild(st); }
    root.textContent = '';
    var w = el('div', 'rp');
    Object.keys(B.c).forEach(function (k) { w.style.setProperty('--r-' + k, B.c[k]); });

    var top = el('div', 'top'), logo = el('div', 'logo');
    if (brand === 'b99') { var im = el('img'); im.src = 'b99/b99-logo.png'; im.alt = 'B99 Suspension'; logo.appendChild(im); }
    else { logo.textContent = 'A-RIDE '; logo.appendChild(el('span', null, 'SUSPENSION')); }
    top.appendChild(logo); w.appendChild(top);

    if (!d) {
      var bad = el('div', 'board'); bad.append(el('div', 'bhead', ''), el('div', 'bnote', 'This link is missing its settings. It may have been cut off when it was sent. Text us and we\u2019ll send it again.'));
      w.appendChild(bad);
    } else {
      var rb = el('div', 'board riderb');
      rb.append(el('div', 'lab', 'RIDER'), el('div', 'name', d.name || 'Rider'));
      if (d.bike) rb.appendChild(el('div', 'bikeline', d.bike));
      w.appendChild(rb);

      var tiles = el('div', 'tiles');
      var ds = d.date ? new Date(d.date + 'T12:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '';
      [['SET UP', ds], ['RIDER WEIGHT', d.weight ? d.weight + ' lbs' : '']].forEach(function (t) {
        if (!t[1]) return; var x = el('div', 'tile'); x.append(el('span', null, t[0]), el('b', null, t[1])); tiles.appendChild(x);
      });
      if (tiles.children.length) w.appendChild(tiles);

      var board = function (title, sub, bigs, rows, low) {
        bigs = bigs.filter(function (b) { return b[1]; }); rows = rows.filter(function (r) { return r[1]; });
        if (!bigs.length && !rows.length && !low) return;
        var b = el('div', 'board'), h = el('div', 'bhead'); h.append(el('div', 't', title), el('div', 'm', sub)); b.appendChild(h);
        if (bigs.length) {
          var g = el('div', 'bigs'); g.style.gridTemplateColumns = 'repeat(' + bigs.length + ',minmax(0,1fr))';
          bigs.forEach(function (x) { var c = el('div', 'big'); c.append(el('span', null, x[0]), el('b', null, x[1]), el('small', null, x[2] + ' out')); g.appendChild(c); });
          b.appendChild(g);
        }
        if (rows.length) { var r = el('div', 'rows'); rows.forEach(function (x) { r.append(el('span', null, x[0]), el('b', null, x[1] + ' ' + x[2])); }); b.appendChild(r); }
        if (low) b.appendChild(el('div', 'low', low));
        w.appendChild(b);
      };
      var lowTxt = function (on, amt) { return on ? 'Lowered / stroke reduced' + (amt ? ': ' + amt : '') : ''; };
      board('FORK', d.air ? 'Air' : 'Coil spring',
        [['COMPRESSION', d.fComp, d.fCompU || 'clicks'], ['REBOUND', d.fReb, d.fRebU || 'clicks']],
        (d.air ? [['Air pressure', d.fAir, 'psi']] : [['Spring rate', d.fRate, 'kg/mm'], ['Spring preload', d.fPre, 'mm'], ['Oil level', d.fOil, d.fOilU || 'mm']])
          .concat([['Fork height in clamps', d.fHeight, 'mm']]), lowTxt(d.fLow, d.fLowAmt));
      board('SHOCK', '',
        [['LOW COMP', d.sLsc, d.sLscU || 'clicks'], ['HIGH COMP', d.sHsc, d.sHscU || 'turns'], ['REBOUND', d.sReb, d.sRebU || 'clicks']],
        [['Race sag', d.sSag, 'mm'], ['Spring rate', d.sRate, 'kg/mm'], ['Spring preload', d.sPre, 'mm']], lowTxt(d.sLow, d.sLowAmt));
      if (d.notes) { var nb = el('div', 'board'), nt = el('div', 'bnote'); nt.append(el('span', null, 'NOTES'), document.createTextNode(d.notes)); nb.appendChild(nt); w.appendChild(nb); }
      w.appendChild(el('p', 'how', 'Count clicks and turns out from fully closed (turned all the way in, clockwise).'));
    }
    var a = el('a', 'book', 'TEXT ' + B.name.toUpperCase() + ' TO BOOK SERVICE'); a.href = 'sms:' + B.phone.replace(/\D/g, ''); w.appendChild(a);
    root.appendChild(w);
  }
  window.SetupPage = { encode: encode, decode: decode, link: link, render: render, brands: BRANDS };
})();
