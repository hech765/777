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

  function drawMosaicStudy(hCtx, w, h, t) {
    hCtx.fillStyle = "#090704";
    hCtx.fillRect(0, 0, w, h);
    const cols = 56, rows = 44;
    const cw = w / cols, ch = h / rows;
    const aspect = w / Math.max(h, 1);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const nx = c / cols, ny = r / rows;
        const dHalo = Math.hypot((nx - 0.5) * aspect, ny - 0.44);
        let color = "#451A03", glyph = ".";
        if (ny > 0.78) {
          color = (c % 3 === 0) ? "#10B981" : (c % 4 === 0 ? "#EC4899" : (c % 5 === 0 ? "#3B82F6" : "#A855F7"));
          glyph = (c + r) % 2 === 0 ? "#" : "0";
        } else if (dHalo < 0.36 && ny > 0.16) {
          if (nx < 0.49) {
            const tile = ((Math.floor(c / 2) + Math.floor(r / 3)) % 2 === 0);
            color = tile ? "#F5F5F4" : "#334155";
            glyph = tile ? "#" : "@";
          } else {
            color = ((c * 3 + r) % 5 === 0) ? "#EC4899" : ((c + r) % 4 === 0 ? "#10B981" : ((c + r) % 3 === 0 ? "#3B82F6" : "#FACC15"));
            glyph = "0";
          }
        } else if (dHalo < 0.50) {
          color = ((c + r + Math.floor(t * 2.2)) % 5 === 0) ? "#FEF08A" : "#D97706";
          glyph = MOSAIC_CHARS[(c + r) % MOSAIC_CHARS.length];
        }
        hCtx.drawImage(buildGlyphTile(glyph, color), c * cw, r * ch, cw, ch);
      }
    }
    hCtx.save();
    hCtx.globalCompositeOperation = "lighter";
    for (let b = 0; b < 14; b++) {
      const bx = w * (0.16 + ((b * 0.618 + t * 0.015) % 0.68));
      const by = h * (0.12 + ((b * 0.382 - t * 0.02 + 10) % 0.66));
      const rad = (6 + (b % 4) * 4) * (0.85 + 0.25 * Math.sin(t * 1.4 + b));
      const bg = hCtx.createRadialGradient(bx, by, 0, bx, by, rad);
      bg.addColorStop(0, "rgba(254, 240, 138, 0.28)");
      bg.addColorStop(1, "rgba(234, 179, 8, 0)");
      hCtx.fillStyle = bg;
      hCtx.beginPath(); hCtx.arc(bx, by, rad, 0, Math.PI * 2); hCtx.fill();
    }
    hCtx.restore();
  }

  function drawLightPainting(hCtx, w, h, t) {
    hCtx.fillStyle = "#050816";
    hCtx.fillRect(0, 0, w, h);
    const fg = hCtx.createRadialGradient(w * 0.14, h * 0.16, 0, w * 0.14, h * 0.16, w * 0.72);
    fg.addColorStop(0, "rgba(217, 70, 239, 0.34)");
    fg.addColorStop(0.5, "rgba(126, 34, 206, 0.12)");
    fg.addColorStop(1, "rgba(5, 8, 22, 0)");
    hCtx.fillStyle = fg; hCtx.fillRect(0, 0, w, h);
    hCtx.save();
    hCtx.globalCompositeOperation = "lighter";
    const ribbons = [
      { bloom: "rgba(255, 42, 75, 0.22)", mid: "rgba(255, 70, 95, 0.68)", core: "rgba(255, 235, 238, 0.95)", off: 0.0, amp: 0.28 },
      { bloom: "rgba(255, 176, 32, 0.20)", mid: "rgba(255, 195, 65, 0.62)", core: "rgba(255, 248, 220, 0.95)", off: 1.4, amp: 0.24 },
      { bloom: "rgba(41, 121, 255, 0.22)", mid: "rgba(65, 145, 255, 0.65)", core: "rgba(225, 240, 255, 0.95)", off: 2.9, amp: 0.30 },
      { bloom: "rgba(16, 217, 138, 0.18)", mid: "rgba(40, 230, 155, 0.56)", core: "rgba(220, 255, 240, 0.92)", off: 4.3, amp: 0.21 }
    ];
    hCtx.lineCap = "round";
    for (const rb of ribbons) {
      hCtx.beginPath();
      for (let i = 0; i <= 48; i++) {
        const u = i / 48;
        const x = w * (0.08 + u * 0.84 + Math.sin(u * 4.5 + t * 0.8 + rb.off) * 0.11);
        const y = h * (0.48 + Math.sin(u * 5.2 + t * 1.15 + rb.off) * rb.amp + Math.cos(u * 3.1 - t * 0.7) * 0.12);
        if (i === 0) hCtx.moveTo(x, y); else hCtx.lineTo(x, y);
      }
      hCtx.strokeStyle = rb.bloom; hCtx.lineWidth = 22; hCtx.stroke();
      hCtx.strokeStyle = rb.mid; hCtx.lineWidth = 7; hCtx.stroke();
      hCtx.strokeStyle = rb.core; hCtx.lineWidth = 2; hCtx.stroke();
      const fu = (t * 0.18 + rb.off * 0.1) % 1;
      const fx = w * (0.08 + fu * 0.84 + Math.sin(fu * 4.5 + t * 0.8 + rb.off) * 0.11);
      const fy = h * (0.48 + Math.sin(fu * 5.2 + t * 1.15 + rb.off) * rb.amp + Math.cos(fu * 3.1 - t * 0.7) * 0.12);
      hCtx.strokeStyle = "rgba(255, 255, 255, 0.85)"; hCtx.lineWidth = 1.2;
      hCtx.beginPath();
      hCtx.moveTo(fx - 10, fy); hCtx.lineTo(fx + 10, fy);
      hCtx.moveTo(fx, fy - 10); hCtx.lineTo(fx, fy + 10);
      hCtx.stroke();
    }
    hCtx.restore();
    const pat = hCtx.createPattern(grainTile, "repeat");
    if (pat) { hCtx.fillStyle = pat; hCtx.fillRect(0, 0, w, h); }
    const words = ["whipped", "the", "Christmas", "lights"];
    const activeW = Math.floor(t * 1.7) % words.length;
    hCtx.font = "600 16px system-ui, sans-serif";
    let totalW = 28;
    for (const wd of words) totalW += hCtx.measureText(wd + " ").width;
    const px = 20, py = h - 54;
    hCtx.fillStyle = "rgba(12, 12, 18, 0.78)";
    hCtx.fillRect(px, py, totalW, 34);
    let curX = px + 14;
    hCtx.textAlign = "left";
    words.forEach((wd, i) => {
      hCtx.fillStyle = i === activeW ? "#F460B2" : "#F8FAFC";
      hCtx.fillText(wd, curX, py + 23);
      curX += hCtx.measureText(wd + " ").width;
    });
  }

  window.Showcase777.drawOriginal2D = function (id, ctx, w, h, t) {
    if (id === 1) drawLedSeasons(ctx, w, h, t);
    else if (id === 2) drawMosaicStudy(ctx, w, h, t);
    else if (id === 3) drawLightPainting(ctx, w, h, t);
  };
})();
