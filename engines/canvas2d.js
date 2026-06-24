(function () {
  window.Showcase777 = window.Showcase777 || {};

  const grainTile = document.createElement("canvas");
  grainTile.width = 160;
  grainTile.height = 160;
  (function buildGrain() {
    const gCtx = grainTile.getContext("2d");
    const img = gCtx.createImageData(160, 160);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = (Math.random() * 255) | 0;
      img.data[i] = v; img.data[i + 1] = v; img.data[i + 2] = v; img.data[i + 3] = 16;
    }
    gCtx.putImageData(img, 0, 0);
  })();

  let ledMaskCanvas = document.createElement("canvas");
  let ledMaskW = 0, ledMaskH = 0;
  function getLedMask(w, h) {
    if (ledMaskW === w && ledMaskH === h) return ledMaskCanvas;
    ledMaskW = w; ledMaskH = h;
    ledMaskCanvas.width = w; ledMaskCanvas.height = h;
    const mCtx = ledMaskCanvas.getContext("2d");
    mCtx.fillStyle = "rgba(6, 8, 10, 0.88)";
    mCtx.fillRect(0, 0, w, h);
    mCtx.globalCompositeOperation = "destination-out";
    const cell = Math.max(4, Math.round(w / 92));
    const r = cell * 0.36;
    mCtx.fillStyle = "#000";
    mCtx.beginPath();
    for (let y = cell * 0.5; y < h; y += cell) {
      for (let x = cell * 0.5; x < w; x += cell) {
        mCtx.moveTo(x + r, y);
        mCtx.arc(x, y, r, 0, Math.PI * 2);
      }
    }
    mCtx.fill();
    mCtx.globalCompositeOperation = "source-over";
    return ledMaskCanvas;
  }

  const lakeBuf = document.createElement("canvas");
  lakeBuf.width = 120; lakeBuf.height = 104;
  const lakeCtx = lakeBuf.getContext("2d");

  const MOSAIC_CHARS = ["@", "#", "0", "=", "-", ":", "."];
  const mosaicPaletteCache = new Map();
  function buildGlyphTile(ch, color) {
    const key = ch + color;
    if (mosaicPaletteCache.has(key)) return mosaicPaletteCache.get(key);
    const c = document.createElement("canvas");
    c.width = 10; c.height = 12;
    const cx = c.getContext("2d");
    cx.font = "bold 10px monospace";
    cx.textAlign = "center"; cx.textBaseline = "middle";
    cx.fillStyle = color; cx.fillText(ch, 5, 6);
    mosaicPaletteCache.set(key, c);
    return c;
  }

  function drawLedSeasons(hCtx, w, h, t) {
    const winter = 0.5 - 0.5 * Math.cos(t * 0.4);
    const lw = lakeBuf.width, lh = lakeBuf.height;
    const skyGrad = lakeCtx.createLinearGradient(0, 0, 0, lh * 0.62);
    if (winter > 0.5) { skyGrad.addColorStop(0, "#1E293B"); skyGrad.addColorStop(1, "#7DD3FC"); }
    else { skyGrad.addColorStop(0, "#1F1410"); skyGrad.addColorStop(1, "#EA580C"); }
    lakeCtx.fillStyle = skyGrad; lakeCtx.fillRect(0, 0, lw, lh * 0.62);
    lakeCtx.fillStyle = winter > 0.5 ? "#334155" : "#163042";
    lakeCtx.fillRect(0, lh * 0.62, lw, lh * 0.24);
    lakeCtx.fillStyle = winter > 0.5 ? "#E2E8F0" : "#854D0E";
    lakeCtx.fillRect(0, lh * 0.84, lw, lh * 0.16);
    lakeCtx.fillStyle = winter > 0.5 ? "#FFFFFF" : "#EAB308";
    lakeCtx.fillRect(0, lh * 0.84, lw, 2);
    for (let i = 0; i < 24; i++) {
      const sx = ((i * 37 + Math.floor(t * 4) * 3) % lw);
      const sy = Math.floor(lh * 0.64 + ((i * 19) % 18));
      lakeCtx.fillStyle = winter > 0.5 ? "#E0F2FE" : "#FDE047";
      lakeCtx.fillRect(sx, sy, 2, 1);
    }
    lakeCtx.fillStyle = "#2A1F18";
    lakeCtx.fillRect(18, 28, 8, 62); lakeCtx.fillRect(24, 26, 36, 4);
    const swingA = Math.sin(t * 1.6) * 0.26;
    for (let f = 0; f < 22; f++) {
      const fx = 6 + f * 3.1;
      const sway = Math.sin(t * 1.4 + f * 0.5) * 2.2;
      const len = 24 + (f % 5) * 6;
      lakeCtx.strokeStyle = winter > 0.5 ? (f % 3 === 0 ? "#CBD5E1" : "#64748B") : (f % 3 === 0 ? "#F59E0B" : "#EA580C");
      lakeCtx.lineWidth = 1.6;
      lakeCtx.beginPath();
      lakeCtx.moveTo(fx, 18 + (f % 3) * 3);
      lakeCtx.quadraticCurveTo(fx + sway, 18 + len * 0.5, fx + sway * 1.4, 18 + len);
      lakeCtx.stroke();
    }
    const rx = 56, ry = 28;
    const bx = rx + Math.sin(swingA) * 34, by = ry + Math.cos(swingA) * 34;
    lakeCtx.strokeStyle = "#E2E8F0"; lakeCtx.lineWidth = 1;
    lakeCtx.beginPath(); lakeCtx.moveTo(rx, ry); lakeCtx.lineTo(bx, by); lakeCtx.stroke();
    lakeCtx.fillStyle = "#78350F"; lakeCtx.fillRect(bx - 3, by, 6, 2);
    for (let p = 0; p < 36; p++) {
      const px = ((p * 29 + t * (winter > 0.5 ? 7 : 12)) % lw);
      const py = ((p * 17 + t * (winter > 0.5 ? 10 : 14)) % (lh * 0.85));
      lakeCtx.fillStyle = winter > 0.5 ? "#FFFFFF" : (p % 2 === 0 ? "#FB923C" : "#FACC15");
      lakeCtx.fillRect(px, py, 1.5, 1.5);
    }
    hCtx.imageSmoothingEnabled = false;
    hCtx.drawImage(lakeBuf, 0, 0, w, h);
    hCtx.imageSmoothingEnabled = true;
    hCtx.drawImage(getLedMask(w, h), 0, 0);
  }

  window.Showcase777.drawOriginal2D = function (id, ctx, w, h, t) {
    if (id === 1) drawLedSeasons(ctx, w, h, t);
      };
})();
