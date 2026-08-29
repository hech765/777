(function () {
  window.Showcase777 = window.Showcase777 || {};
  const RAMP_TV = " .'`,:;-~i!l+rcvxzXYUJCLQ0OZmwqpdbkhao#MW&8%B@$";

  function makeRng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (Math.imul(1664525, s) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  const tvState = {
    ready: false,
    w: 240,
    h: 253,
    rgb: null,
    pink: null,
    blue: null,
    gridKey: "",
    cols: 68,
    rows: 42,
    X: null,
    Y: null,
    head: null,
    grain: null,
    jitter: null,
  };

  window.Showcase777.initTvGirl = function (srcUrl, onReady) {
    const im = new Image();
    im.onload = () => {
      const c = document.createElement("canvas");
      c.width = tvState.w; c.height = tvState.h;
      const cx = c.getContext("2d");
      cx.drawImage(im, 0, 0, tvState.w, tvState.h);
      const data = cx.getImageData(0, 0, tvState.w, tvState.h).data;
      const n = tvState.w * tvState.h;
      const rgb = new Float32Array(n * 3);
      const pink = new Float32Array(n);
      const blue = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const r = data[i * 4] / 255, g = data[i * 4 + 1] / 255, b = data[i * 4 + 2] / 255;
        rgb[i * 3] = r; rgb[i * 3 + 1] = g; rgb[i * 3 + 2] = b;
        pink[i] = Math.min(1, Math.max(0, (r - b) * 3));
        blue[i] = Math.min(1, Math.max(0, (b - r) * 3));
      }
      tvState.rgb = rgb; tvState.pink = pink; tvState.blue = blue; tvState.ready = true;
      if (onReady) onReady();
    };
    im.src = srcUrl;
  };

  function ensureTvGrid(cols, rows) {
    const key = cols + "x" + rows;
    if (tvState.gridKey === key) return;
    tvState.gridKey = key; tvState.cols = cols; tvState.rows = rows;
    const n = cols * rows;
    const X = new Float32Array(n), Y = new Float32Array(n), head = new Float32Array(n);
    const scaleX = tvState.w / cols, scaleY = tvState.h / rows;
    const hx0 = (560 / 720) * tvState.w, hy0 = (250 / 759) * tvState.h;
    const hrx = (230 / 720) * tvState.w, hry = (190 / 759) * tvState.h;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const px = (c + 0.5) * scaleX, py = (r + 0.5) * scaleY;
        X[idx] = px; Y[idx] = py;
        head[idx] = Math.pow(Math.min(1, Math.max(0, 1 - Math.hypot((px - hx0) / hrx, (py - hy0) / hry))), 0.7);
      }
    }
    const rng = makeRng(29);
    const grain = new Float32Array(24 * n);
    for (let k = 0; k < grain.length; k++) grain[k] = rng();
    const jitter = new Float32Array(n);
    for (let k = 0; k < n; k++) jitter[k] = rng() - 0.5;
    tvState.X = X; tvState.Y = Y; tvState.head = head; tvState.grain = grain; tvState.jitter = jitter;
  }

  window.Showcase777.drawTvGirlFrame = function (ctx, w, h, time) {
    ctx.fillStyle = "#040406";
    ctx.fillRect(0, 0, w, h);
    if (!tvState.ready) return;
    const cols = 68, rows = 42;
    ensureTvGrid(cols, rows);
    const DURATION = 20.0;
    const t = ((time % DURATION) + DURATION) % DURATION;
    const TAU = Math.PI * 2;
    const br = 0.5 - 0.5 * Math.cos(TAU * 4 * t / DURATION);
    const sc = 1 + 0.011 * br;
    const lp = 0.16 * Math.sin(TAU * 2 * t / DURATION);
    const chestX = (430 / 720) * tvState.w, chestY = (640 / 759) * tvState.h;
    const neckX = (470 / 720) * tvState.w, neckY = (330 / 759) * tvState.h;
    const dyBreath = (3.5 / 759) * tvState.h * br;
    const gOff = (Math.floor(t * 12) % 24) * cols * rows;
    const topIdx = RAMP_TV.length - 1, tw = tvState.w, th = tvState.h;
    const cw = w / cols, ch = h / rows;

    ctx.font = `bold ${Math.max(8, Math.round(ch * 0.92))}px monospace`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    let lastKey = -1;

    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const pIdx = j * cols + i;
        let ux = chestX + (tvState.X[pIdx] - chestX) / sc;
        let uy = chestY + (tvState.Y[pIdx] - chestY) / sc + dyBreath;
        const ang = -0.016 * br * tvState.head[pIdx];
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rx = ux - neckX, ry = uy - neckY;
        ux = neckX + rx * ca + ry * sa - 0.5;
        uy = neckY - rx * sa + ry * ca - 0.5;
        const x0 = Math.max(0, Math.min(tw - 1, Math.floor(ux)));
        const y0 = Math.max(0, Math.min(th - 1, Math.floor(uy)));
        const x1 = Math.max(0, Math.min(tw - 1, x0 + 1));
        const y1 = Math.max(0, Math.min(th - 1, y0 + 1));
        const fx = Math.min(1, Math.max(0, ux - x0)), fy = Math.min(1, Math.max(0, uy - y0));
        const w00 = (1 - fx) * (1 - fy), w10 = fx * (1 - fy), w01 = (1 - fx) * fy, w11 = fx * fy;
        const i00 = y0 * tw + x0, i10 = y0 * tw + x1, i01 = y1 * tw + x0, i11 = y1 * tw + x1;
        let rr = tvState.rgb[i00 * 3] * w00 + tvState.rgb[i10 * 3] * w10 + tvState.rgb[i01 * 3] * w01 + tvState.rgb[i11 * 3] * w11;
        let gg = tvState.rgb[i00 * 3 + 1] * w00 + tvState.rgb[i10 * 3 + 1] * w10 + tvState.rgb[i01 * 3 + 1] * w01 + tvState.rgb[i11 * 3 + 1] * w11;
        let bb = tvState.rgb[i00 * 3 + 2] * w00 + tvState.rgb[i10 * 3 + 2] * w10 + tvState.rgb[i01 * 3 + 2] * w01 + tvState.rgb[i11 * 3 + 2] * w11;
        const pk = tvState.pink[i00] * w00 + tvState.pink[i10] * w10 + tvState.pink[i01] * w01 + tvState.pink[i11] * w11;
        const bl = tvState.blue[i00] * w00 + tvState.blue[i10] * w10 + tvState.blue[i01] * w01 + tvState.blue[i11] * w11;
        const mod = 1 + lp * pk - lp * bl;
        rr = Math.min(1.2, Math.max(0, rr * mod)); gg = Math.min(1.2, Math.max(0, gg * mod)); bb = Math.min(1.2, Math.max(0, bb * mod));
        const mx = Math.max(rr, gg, bb);
        const mxMod = mx > 0.08 ? 0.05 * (tvState.grain[gOff + pIdx] - 0.5) : 0;
        const dens = 0.015 + 0.6 * Math.pow(Math.min(1, Math.max(0, mx * 1.3 + mxMod)), 1.05);
        if (dens < 0.03) continue;
        const jit = dens > 0.05 ? tvState.jitter[pIdx] : 0;
        const glyph = RAMP_TV[Math.max(0, Math.min(topIdx, Math.round(Math.pow(Math.min(1, dens * 1.5), 0.6) * topIdx + jit)))];
        if (glyph === " ") continue;
        const cr = Math.round(Math.min(1, Math.pow(Math.min(1, rr), 0.75) * 1.4) * 255) & 248;
        const cg = Math.round(Math.min(1, Math.pow(Math.min(1, gg), 0.75) * 1.4) * 255) & 248;
        const cb = Math.round(Math.min(1, Math.pow(Math.min(1, bb), 0.75) * 1.4) * 255) & 248;
        const key = (cr << 16) | (cg << 8) | cb;
        if (key !== lastKey) { lastKey = key; ctx.fillStyle = `rgb(${cr},${cg},${cb})`; }
        ctx.fillText(glyph, (i + 0.5) * cw, (j + 0.5) * ch);
      }
    }
  };
})();
