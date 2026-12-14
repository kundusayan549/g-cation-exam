(function () {
  var W = 2000, H = 1414;
  var FONT_CSS = 'https://fonts.googleapis.com/css2?family=Allura&family=Cormorant+Garamond:wght@500;700&family=Mrs+Saint+Delafield&display=swap';

  function loadFonts() {
    return new Promise(function (res) {
      var l = document.getElementById('gc-cert-fonts');
      if (!l) {
        l = document.createElement('link');
        l.id = 'gc-cert-fonts'; l.rel = 'stylesheet'; l.href = FONT_CSS;
        l.onload = function () { res(); }; l.onerror = function () { res(); };
        document.head.appendChild(l);
      } else res();
    }).then(function () {
      var specs = ['100px Allura', '700 40px "Cormorant Garamond"', '500 40px "Cormorant Garamond"', '100px "Mrs Saint Delafield"'];
      return Promise.race([
        Promise.all(specs.map(function (s) { return document.fonts.load(s, 'Aa'); })),
        new Promise(function (r) { setTimeout(r, 4000); })
      ]);
    });
  }

  function loadImg(src) {
    return new Promise(function (res) {
      var i = new Image();
      i.onload = function () { res(i); }; i.onerror = function () { res(null); };
      i.src = src;
    });
  }

  function gold(c, x0, y0, x1, y1) {
    var g = c.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, '#8a6112'); g.addColorStop(0.35, '#f3dc74'); g.addColorStop(0.65, '#c9a227'); g.addColorStop(1, '#8a6112');
    return g;
  }

  function spaced(c, text, cx, y, sp) {
    var total = 0, i, w = [];
    for (i = 0; i < text.length; i++) { w[i] = c.measureText(text[i]).width; total += w[i] + sp; }
    total -= sp;
    var x = cx - total / 2, a = c.textAlign;
    c.textAlign = 'left';
    for (i = 0; i < text.length; i++) { c.fillText(text[i], x, y); x += w[i] + sp; }
    c.textAlign = a;
  }

  function leaf(c, x, y, len, wid, ang, fill) {
    c.save(); c.translate(x, y); c.rotate(ang); c.fillStyle = fill;
    c.beginPath(); c.moveTo(0, 0);
    c.quadraticCurveTo(len / 2, -wid, len, 0);
    c.quadraticCurveTo(len / 2, wid, 0, 0);
    c.fill(); c.restore();
  }

  function cluster(c) {
    var g = gold(c, 0, 1000, 300, 1350);
    c.strokeStyle = g; c.lineWidth = 5;
    c.beginPath(); c.moveTo(70, 1300); c.bezierCurveTo(100, 1200, 140, 1150, 175, 1080); c.stroke();
    leaf(c, 120, 1130, 230, 48, -1.75, g);
    leaf(c, 140, 1190, 200, 45, -0.85, g);
    leaf(c, 60, 1290, 230, 55, -0.12, g);
    c.globalAlpha = 0.55;
    leaf(c, 130, 1230, 210, 50, -1.2, g);
    c.globalAlpha = 1;
    [[185, 1110, 24], [222, 1090, 20], [215, 1160, 22]].forEach(function (b) {
      c.fillStyle = g; c.beginPath(); c.arc(b[0], b[1], b[2], 0, 7); c.fill();
    });
  }

  function waves(c) {
    var g1 = c.createLinearGradient(0, 0, 600, 800);
    g1.addColorStop(0, '#e6c97a'); g1.addColorStop(1, '#a9772e');
    c.fillStyle = g1; c.beginPath(); c.moveTo(0, 0); c.lineTo(620, 0);
    c.bezierCurveTo(560, 150, 300, 160, 170, 330);
    c.bezierCurveTo(60, 470, 110, 640, 70, 830); c.lineTo(0, 900); c.closePath(); c.fill();
    var g2 = c.createLinearGradient(0, 0, 400, 700);
    g2.addColorStop(0, '#9c6a33'); g2.addColorStop(1, '#5a3a1a');
    c.fillStyle = g2; c.beginPath(); c.moveTo(0, 0); c.lineTo(470, 0);
    c.bezierCurveTo(420, 110, 200, 140, 110, 300);
    c.bezierCurveTo(30, 440, 100, 600, 60, 760); c.lineTo(0, 820); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,240,190,.35)';
    for (var y = 20; y < 700; y += 22) for (var x = (y / 22) % 2 ? 10 : 0; x < 420 - y * 0.3; x += 22) { c.beginPath(); c.arc(x, y, 2.2, 0, 7); c.fill(); }
  }

  function seal(c, cx, cy, r) {
    var g = gold(c, cx - r, cy - r, cx + r, cy + r);
    c.fillStyle = g;
    c.beginPath(); c.moveTo(cx - 40, cy + r - 20); c.lineTo(cx - 80, cy + r + 130); c.lineTo(cx - 35, cy + r + 95); c.lineTo(cx - 5, cy + r + 140); c.lineTo(cx + 20, cy + r - 10); c.fill();
    c.beginPath(); c.moveTo(cx + 25, cy + r - 15); c.lineTo(cx + 40, cy + r + 140); c.lineTo(cx + 75, cy + r + 95); c.lineTo(cx + 120, cy + r + 125); c.lineTo(cx + 70, cy + r - 25); c.fill();
    for (var i = 0; i < 40; i++) {
      var a = i / 40 * Math.PI * 2;
      c.beginPath(); c.arc(cx + Math.cos(a) * (r - 4), cy + Math.sin(a) * (r - 4), 9, 0, 7); c.fill();
    }
    c.beginPath(); c.arc(cx, cy, r - 4, 0, 7); c.fill();
    var rg = c.createRadialGradient(cx, cy, 5, cx, cy, r - 18);
    rg.addColorStop(0, '#fff1a8'); rg.addColorStop(0.5, '#d7a935'); rg.addColorStop(1, '#a67816');
    c.fillStyle = rg; c.beginPath(); c.arc(cx, cy, r - 20, 0, 7); c.fill();
    c.strokeStyle = 'rgba(120,80,10,.6)'; c.lineWidth = 3;
    c.beginPath(); c.arc(cx, cy, r - 36, 0, 7); c.stroke();
    for (i = 0; i < 18; i++) {
      var t = i / 18 * Math.PI * 2;
      leaf(c, cx + Math.cos(t) * (r - 40), cy + Math.sin(t) * (r - 40), 30, 8, t + 1.4, 'rgba(120,80,10,.5)');
    }
  }

  function crown(c, x, y) {
    c.save(); c.translate(x, y); c.fillStyle = '#e8b730';
    c.beginPath(); c.moveTo(-18, 0); c.lineTo(-22, -22); c.lineTo(-9, -11); c.lineTo(0, -26); c.lineTo(9, -11); c.lineTo(22, -22); c.lineTo(18, 0); c.closePath(); c.fill();
    c.restore();
  }

  function rankBadge(c, cx, cy, rank) {
    var g = gold(c, cx - 120, cy - 120, cx + 120, cy + 120);
    for (var side = -1; side <= 1; side += 2) {
      for (var i = 0; i < 12; i++) {
        var th = 0.1 + (i / 11) * Math.PI * 0.85;
        var x = cx + side * 112 * Math.sin(th), y = cy + 112 * Math.cos(th);
        var ang = Math.atan2(-Math.sin(th), side * Math.cos(th));
        leaf(c, x, y, 50, 17, ang + 0.6, g);
        leaf(c, x, y, 46, 15, ang - 0.6, g);
      }
    }
    c.fillStyle = '#17171c'; c.beginPath(); c.arc(cx, cy, 92, 0, 7); c.fill();
    c.strokeStyle = '#caa24a'; c.lineWidth = 4; c.beginPath(); c.arc(cx, cy, 92, 0, 7); c.stroke();
    c.lineWidth = 1.5; c.beginPath(); c.arc(cx, cy, 80, 0, 7); c.stroke();
    crown(c, cx, cy - 38);
    c.fillStyle = '#f5b82e'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    c.font = '700 96px "Cormorant Garamond", serif'; c.fillText(rank, cx, cy + 40);
    c.font = '700 24px "Cormorant Garamond", serif'; c.fillText('RANK', cx, cy + 70);
  }

  function signature(c, cx, y, script, name, role) {
    c.textAlign = 'center'; c.fillStyle = '#1b1b1b';
    c.font = '110px "Mrs Saint Delafield", cursive'; c.fillText(script, cx, y);
    c.strokeStyle = '#c4973f'; c.lineWidth = 5;
    c.beginPath(); c.moveTo(cx - 220, y + 28); c.lineTo(cx + 220, y + 28); c.stroke();
    c.fillStyle = '#4a3410'; c.font = '700 44px "Cormorant Garamond", serif'; c.fillText(name, cx, y + 78);
    c.fillStyle = '#5a4520'; c.font = '500 38px "Cormorant Garamond", serif'; c.fillText(role, cx, y + 118);
  }

  function make(o) {
    o = o || {};
    var name = String(o.name || 'Student').trim();
    var rank = String(Math.max(1, parseInt(o.rank, 10) || 1)); if (rank.length < 2) rank = '0' + rank;
    var date = o.date || new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });

    return Promise.all([loadFonts(), loadImg(o.logo || 'logo.png')]).then(function (r) {
      var logo = r[1];
      var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      var c = cv.getContext('2d');

      var bg = c.createRadialGradient(W / 2, H / 2, 100, W / 2, H / 2, 1200);
      bg.addColorStop(0, '#fbf9e4'); bg.addColorStop(1, '#ddd5a8');
      c.fillStyle = bg; c.fillRect(0, 0, W, H);

      waves(c);
      c.save(); cluster(c); c.restore();
      c.save(); c.translate(W, 0); c.scale(-1, 1); cluster(c); c.restore();

      var fg = gold(c, 0, 0, W, H);
      c.strokeStyle = fg; c.lineWidth = 9; c.strokeRect(72, 72, W - 144, H - 144);
      c.lineWidth = 2.5; c.strokeRect(52, 52, W - 104, H - 104);

      seal(c, 1805, 215, 95);

      c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      if (logo) {
        var lw = Math.min(640, logo.width), lh = lw * logo.height / logo.width;
        c.drawImage(logo, W / 2 - lw / 2, 90, lw, lh);
      } else {
        var lg = c.createLinearGradient(740, 100, 860, 240);
        lg.addColorStop(0, '#7c3aed'); lg.addColorStop(1, '#3b1578');
        c.fillStyle = lg; c.beginPath(); c.arc(800, 168, 66, 0, 7); c.fill();
        c.fillStyle = '#fff'; c.font = '700 96px "Cormorant Garamond", serif'; c.fillText('G', 800, 202);
        c.textAlign = 'left'; c.fillStyle = '#c9a227'; c.font = '500 150px "Cormorant Garamond", serif'; c.fillText('-CATION', 870, 218);
        c.textAlign = 'center'; c.fillStyle = '#1e1b18'; c.font = '700 30px "Cormorant Garamond", serif';
        spaced(c, 'LEARN . GROW . SUCCEED', 1050, 262, 9);
      }

      var tfs = 96; c.font = '700 ' + tfs + 'px "Cormorant Garamond", serif';
      while (c.measureText('CERTIFICATE OF APPRECIATION').width > 1450 && tfs > 50) { tfs -= 2; c.font = '700 ' + tfs + 'px "Cormorant Garamond", serif'; }
      c.fillStyle = '#5a3d14'; c.fillText('CERTIFICATE OF APPRECIATION', W / 2, 380);
      c.strokeStyle = '#c4973f'; c.lineWidth = 2; c.beginPath(); c.moveTo(650, 405); c.lineTo(1350, 405); c.stroke();

      c.fillStyle = '#2a2118'; c.font = '500 36px "Cormorant Garamond", serif';
      spaced(c, 'THIS CERTIFICATE IS PROUDLY PRESENTED TO', W / 2, 475, 7);

      var fs = 200; c.font = fs + 'px Allura, cursive';
      while (c.measureText(name).width > 1250 && fs > 70) { fs -= 6; c.font = fs + 'px Allura, cursive'; }
      c.fillStyle = '#5c3d12'; c.fillText(name, W / 2, 660);

      c.strokeStyle = '#c4973f'; c.lineWidth = 5;
      c.beginPath(); c.moveTo(460, 730); c.lineTo(1540, 730); c.stroke();
      c.fillStyle = '#e8d9a0';
      [460, 1540].forEach(function (x) { c.beginPath(); c.arc(x, 730, 13, 0, 7); c.fill(); c.stroke(); });

      c.fillStyle = '#1e1b18'; c.font = '700 40px "Cormorant Garamond", serif';
      spaced(c, 'In recognition of their dedication, hard work, and commitment towards', W / 2, 810, 3.5);
      spaced(c, 'learning and personal growth.', W / 2, 868, 3.5);

      c.fillStyle = '#2a2118'; c.font = '500 36px "Cormorant Garamond", serif';
      c.fillText('Presented on this day', W / 2, 960);
      c.fillText(date, W / 2, 1000);

      signature(c, 640, 1170, 'Aritra Mondal', 'ARITRA MONDAL', 'Founder');
      signature(c, 1420, 1170, 'Sayan Kundu', 'SAYAN KUNDU', 'Co-founder');
      rankBadge(c, 1030, 1240, rank);

      return cv;
    });
  }

  function toBlob(o) {
    return make(o).then(function (cv) {
      return new Promise(function (res) { cv.toBlob(res, 'image/png'); });
    });
  }

  function download(o, filename) {
    return toBlob(o).then(function (b) {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(b);
      a.download = filename || 'G-CATION-Certificate.png';
      document.body.appendChild(a); a.click(); a.remove();
    });
  }

  window.GCCert = { make: make, toBlob: toBlob, download: download };
})();
