(function () {
  window.Showcase777 = window.Showcase777 || {};

  window.Showcase777.createTriptychRenderer = function (canvas) {
    const ctx = canvas.getContext("2d", { alpha: false });
    const COLS = 112;
    const ROWS = 96;
    const CW = canvas.width / COLS;
    const CH = canvas.height / ROWS;

    const U = (x) => ((x + 0.5) * 1000) / COLS;
    const V = (y) => ((y + 0.5) * 1000) / ROWS;
    const X = (u) => Math.floor((u * COLS) / 1000);
    const Y = (v) => Math.floor((v * ROWS) / 1000);
    const gridU = Array.from({ length: COLS }, (_, x) => U(x));
    const gridV = Array.from({ length: ROWS }, (_, y) => V(y));

    const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
    const ease = (t) => {
      const c = clamp(t);
      return c * c * (3 - 2 * c);
    };
    const smoothstep = (a, b, x) => ease((x - a) / (b - a));
    const sq = (v) => v * v;

    function hash(x, y) {
      let n = Math.imul((x | 0) + 211, 0x9e3779b1) ^ Math.imul((y | 0) + 389, 0x85ebca77);
      n = Math.imul(n ^ (n >>> 16), 0x7feb352d);
      n = Math.imul(n ^ (n >>> 15), 0x846ca68b);
      return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
    }

    function segInfo(u, v, u0, v0, u1, v1) {
      const du = u1 - u0;
      const dv = v1 - v0;
      const lenSq = du * du + dv * dv || 1;
      const t = clamp(((u - u0) * du + (v - v0) * dv) / lenSq);
      const pu = u0 + du * t;
      const pv = v0 + dv * t;
      const dist = Math.hypot((u - pu) * 0.726, v - pv);
      const cross = ((u - u0) * dv - (v - v0) * du) / Math.sqrt(lenSq);
      return { dist, t, side: cross };
    }

    function ovalInfo(u, v, cu, cv, ru, rv, ang = 0) {
      const c = Math.cos(ang);
      const s = Math.sin(ang);
      const dx = (u - cu) * 0.726;
      const dy = v - cv;
      const rx = ru * 0.726;
      const lx = (dx * c + dy * s) / rx;
      const ly = (dy * c - dx * s) / rv;
      return { d: Math.hypot(lx, ly), lx, ly };
    }

    function trace(pts, key) {
      if (key <= pts[0][0]) return pts[0][1];
      for (let i = 1; i < pts.length; i++) {
        const [a, va] = pts[i - 1];
        const [b, vb] = pts[i];
        if (key <= b) return va + clamp((key - a) / (b - a)) * (vb - va);
      }
      return pts[pts.length - 1][1];
    }

    // ---- Palettes calibrated from artwork regions ----
    const BG_WASH = ["#14100d", "#1e1914", "#2a231c", "#393026"];
    const RAYS = ["#463c31", "#6b5c4a", "#927d63", "#b89f79"];
    const GOLD_FRAME = ["#7d5c36", "#a38460", "#d2ae77", "#f2d699"];

    const STEEL = ["#1c1e22", "#35383e", "#5a5f67", "#8c929c", "#bfc5cd"];
    const CRIMSON_EDGE = ["#58221e", "#7f332c", "#a3463a"];
    const KNIGHT_HAIR = ["#7a6c5d", "#9e8e7b", "#c1ae98", "#e2d0ba"];
    const KNIGHT_SKIN = ["#5a4738", "#866f5d", "#b59a84", "#dfbea6"];

    const ROGUE_HAIR = ["#110b06", "#1d130b", "#2e1f14", "#443020"];
    const ROGUE_SKIN = ["#3b2617", "#62432b", "#8a6242", "#b2835c"];
    const LEATHER = ["#1c120a", "#322013", "#523721", "#785332", "#bd8f58"];
    const VIAL_GOLD = ["#b45309", "#f59e0b", "#fde047", "#fffbeb"];

    const MAIDEN_HAIR = ["#6b5540", "#8e7358", "#b4987a", "#d9c0a3"];
    const MAIDEN_SKIN = ["#91705f", "#bc9b8a", "#e1c2b2", "#f9e1d4"];
    const BLUSH = ["#b87169", "#d6948a", "#e8b4aa"];
    const HEADBAND = ["#9c6122", "#ca8935", "#eab455", "#ffe494"];
    const OLIVE = ["#293125", "#3f4936", "#5b6447", "#8a855c"];
    const BROCADE = ["#6b3c12", "#a35f1f", "#d68d31", "#f0ba53", "#ffe699"];
    const VEIL = ["#9c8c7b", "#c0b1a0", "#e0d4c6", "#f7f1e9"];
    const AMBER_ORB = ["#7c2d12", "#c2410c", "#f97316", "#fdba74"];
    const SPARK_WHITE = "#fff9e6";
    const EYE_BLUE = "#6b93aa";
    const EYE_AMBER = "#b88848";

    const FOIL_SET = new Set([
      ...GOLD_FRAME, ...HEADBAND, ...VIAL_GOLD, ...BROCADE.slice(2), SPARK_WHITE,
    ]);
    const METAL_SET = new Set([...STEEL, ...CRIMSON_EDGE]);
    const SKIN_SET = new Set([...KNIGHT_SKIN, ...ROGUE_SKIN, ...MAIDEN_SKIN, ...BLUSH]);
    const DARK_SET = new Set([
      ...BG_WASH.slice(0, 2), ...ROGUE_HAIR.slice(0, 3), LEATHER[0], STEEL[0], OLIVE[0],
    ]);

    // ---- Framebuffer & ASCII Glyph Tile Blitter ----
    const glyphs = new Array(COLS * ROWS);
    const colors = new Array(COLS * ROWS);
    const strengths = new Float32Array(COLS * ROWS);
    const glows = new Uint8Array(COLS * ROWS);

    function tint(x, y, glyph, color, strength = 1, glow = 0) {
      const ix = Math.floor(x);
      const iy = Math.floor(y);
      if (ix < 0 || iy < 0 || ix >= COLS || iy >= ROWS) return;
      const i = iy * COLS + ix;
      glyphs[i] = glyph;
      colors[i] = color;
      strengths[i] = strength;
      glows[i] = glow ? 1 : 0;
    }

    const light = document.createElement("canvas");
    light.width = COLS;
    light.height = ROWS;
    const lightCtx = light.getContext("2d");

    const softLight = document.createElement("canvas");
    softLight.width = COLS;
    softLight.height = ROWS;
    const softLightCtx = softLight.getContext("2d");
    softLightCtx.filter = "blur(0.75px)";

    const frameImage = ctx.createImageData(canvas.width, canvas.height);
    const lightImage = lightCtx.createImageData(COLS, ROWS);
    const framePixels = new Uint32Array(frameImage.data.buffer);
    const lightPixels = new Uint32Array(lightImage.data.buffer);
    const littleEndian = new Uint8Array(new Uint32Array([1]).buffer)[0] === 1;
    const pack = littleEndian
      ? (rgb, a) => (a << 24) | ((rgb & 255) << 16) | (rgb & 0xff00) | (rgb >> 16)
      : (rgb, a) => (rgb << 8) | a;
    const baseHex = 0x100d0a;
    const basePixel = pack(baseHex, 255);
    framePixels.fill(basePixel);

    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d", { willReadFrequently: true });
    const formats = new Map();
    const cells = Array.from({ length: COLS * ROWS }, (_, i) => {
      const col = i % COLS;
      const row = Math.floor(i / COLS);
      const x = Math.round(col * CW);
      const y = Math.round(row * CH);
      const width = Math.round((col + 1) * CW) - x;
      const height = Math.round((row + 1) * CH) - y;
      const key = width * 100 + height;
      if (!formats.has(key)) formats.set(key, { id: formats.size, width, height, masks: [] });
      return {
        offset: y * canvas.width + x,
        format: formats.get(key),
        glyph: undefined,
        color: undefined,
        step: 0,
        glow: 0,
      };
    });

    function glyphMask(format, glyph) {
      const key = glyph.charCodeAt(0);
      if (format.masks[key]) return format.masks[key];
      const { width, height } = format;
      maskCanvas.width = width;
      maskCanvas.height = height;
      maskCtx.clearRect(0, 0, width, height);
      maskCtx.font = "bold 10px monospace";
      maskCtx.textAlign = "center";
      maskCtx.textBaseline = "middle";
      maskCtx.fillStyle = "#fff";
      maskCtx.fillText(glyph, width / 2, height * 0.54);
      const rgba = maskCtx.getImageData(0, 0, width, height).data;
      const alpha = Float32Array.from({ length: width * height }, (_, idx) => rgba[4 * idx + 3] / 255);
      format.masks[key] = alpha;
      return alpha;
    }

    function blendHex(a, b, ratio) {
      const r = clamp(ratio);
      const ar = a >> 16, ag = (a >> 8) & 255, ab = a & 255;
      const br = b >> 16, bg = (b >> 8) & 255, bb = b & 255;
      return (
        (Math.round(ar + (br - ar) * r) << 16) |
        (Math.round(ag + (bg - ag) * r) << 8) |
        Math.round(ab + (bb - ab) * r)
      );
    }

    const styles = new Map();
    function tileStyle(color) {
      const rgb = Number.parseInt(color.slice(1), 16);
      const foil = FOIL_SET.has(color);
      const metal = METAL_SET.has(color);
      const skin = SKIN_SET.has(color);
      const dark = DARK_SET.has(color);
      const style = {
        fill: dark ? blendHex(baseHex, rgb, 0.72) : rgb,
        ink: foil ? blendHex(rgb, 0xfff5cb, 0.42) : skin ? blendHex(rgb, 0xfff2e8, 0.30) : metal ? blendHex(rgb, 0xe8edf2, 0.34) : blendHex(rgb, 0xf3e8d8, 0.26),
        solid: dark,
        weight: foil ? 0.58 : skin ? 0.70 : metal ? 0.52 : 0.44,
        opacity: foil ? 1.02 : 0.94,
        foil,
        skin,
        tiles: [],
      };
      styles.set(color, style);
      return style;
    }

    function tileFor(format, glyph, color, step, glow) {
      const style = styles.get(color) || tileStyle(color);
      const index = (glyph.charCodeAt(0) * formats.size + format.id) * 2 + glow;
      let ramp = style.tiles[index];
      if (!ramp) {
        ramp = [];
        style.tiles[index] = ramp;
      }
      if (ramp[step]) return ramp[step];

      const level = step / 64;
      const beam = style.foil ? clamp((level - 1) * 2.0) : 0;
      const lit = glow ? 1 : beam + (style.skin ? 0.06 : 0);
      const ink = glow ? 0xfff9db : beam > 0.16 ? 0xfff3bc : style.ink;
      const fill = style.solid ? style.fill : blendHex(baseHex, style.fill, clamp(level * style.weight));
      const opacity = clamp(level * style.opacity);
      const mask = glyphMask(format, glyph);
      const pixels = Uint32Array.from(mask, (alpha) => pack(blendHex(fill, ink, alpha * opacity), 255));
      const bloom = glow ? 0xfff3c4 : ink;
      const lightAlpha = clamp(lit) * (style.foil ? 0.34 : style.skin ? 0.10 : 0.70);
      const tile = {
        pixels,
        light: lit > 0.02 ? pack(bloom, Math.round(lightAlpha * 255)) : 0,
      };
      ramp[step] = tile;
      return tile;
    }

    function paint() {
      const stride = canvas.width;
      for (let i = 0; i < glyphs.length; i++) {
        const cell = cells[i];
        const glyph = glyphs[i];
        if (!glyph && !cell.glyph) continue;
        const color = colors[i];
        const glow = glows[i];
        const step = Math.round(clamp(strengths[i], 0, 1.5) * 64);
        if (cell.glyph === glyph && cell.color === color && cell.step === step && cell.glow === glow) continue;
        cell.glyph = glyph;
        cell.color = color;
        cell.step = step;
        cell.glow = glow;

        const { offset, format } = cell;
        const { width, height } = format;
        if (!glyph) {
          for (let y = 0, target = offset; y < height; y++, target += stride) {
            framePixels.fill(basePixel, target, target + width);
          }
          lightPixels[i] = 0;
          continue;
        }
        const tile = tileFor(format, glyph, color, step, glow);
        const pixels = tile.pixels;
        let src = 0;
        for (let y = 0, target = offset; y < height; y++, target += stride) {
          for (let x = 0; x < width; x++) framePixels[target + x] = pixels[src++];
        }
        lightPixels[i] = tile.light;
      }

      ctx.putImageData(frameImage, 0, 0);
      lightCtx.putImageData(lightImage, 0, 0);
      softLightCtx.clearRect(0, 0, COLS, ROWS);
      softLightCtx.drawImage(light, 0, 0);

      ctx.globalAlpha = 0.56;
      ctx.globalCompositeOperation = "screen";
      ctx.drawImage(softLight, 0, 0, canvas.width, canvas.height);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    }

    // ---- Precomputed Static Regions ----
    let T = 0;
    const bgCells = [];
    for (let y = 0; y < ROWS; y++) {
      const v = gridV[y];
      for (let x = 0; x < COLS; x++) {
        const u = gridU[x];
        const h = hash(x, y);
        const hPatch = hash(x >> 2, y >> 2);
        const dx = (u - 505) * 0.726;
        const dy = v - 275;
        const r = Math.hypot(dx, dy);
        const ang = Math.atan2(dy, dx);
        const rayWave = Math.pow(Math.max(0, Math.cos(ang * 22 + 0.25)), 14);
        const inFan = v < 430 && r > 75 && r < 455;
        const ray = inFan ? rayWave * (1 - smoothstep(200, 440, r)) : 0;
        const vig = 1 - 0.36 * smoothstep(260, 560, Math.hypot((u - 500) * 0.726, v - 480));
        bgCells.push({ x, y, u, v, h, hPatch, ray, vig });
      }
    }

    // Layer 1: Charcoal textured parchment + radiating sunburst rays
    function drawBackdrop(t) {
      const reveal = ease(t / 0.9);
      const rayReveal = ease((t - 0.2) / 1.0);
      for (let i = 0; i < bgCells.length; i++) {
        const c = bgCells[i];
        if (c.h * 0.85 > reveal) continue;
        const shimmer = 0.9 + 0.12 * Math.sin(T * 1.1 + c.hPatch * 12);
        if (c.ray * rayReveal > 0.32) {
          const ri = Math.min(3, Math.floor(c.ray * 3.6));
          const ch = Math.abs(c.u - 505) < 40 ? "|" : c.u < 505 ? "\\" : "/";
          tint(c.x, c.y, ch, RAYS[ri], (0.78 + 0.32 * c.ray) * shimmer);
        } else {
          const bi = Math.min(3, Math.floor((c.hPatch * 0.6 + c.h * 0.4) * 3.3 * c.vig));
          const ch = ".,:;"[(c.h * 4) | 0];
          tint(c.x, c.y, ch, BG_WASH[bi], (0.65 + 0.35 * c.vig) * shimmer);
        }
      }
    }

    // Layer 2: Crisp double antique gold tarot border (1-cell precision)
    function drawFrame(t) {
      const prog = ease(t / 0.9);
      for (let y = 0; y < ROWS; y++) {
        const v = gridV[y];
        for (let x = 0; x < COLS; x++) {
          const u = gridU[x];
          const outerV = (x === 2 || x === COLS - 3) && y >= 2 && y <= ROWS - 3;
          const outerH = (y === 2 || y === ROWS - 3) && x >= 2 && x <= COLS - 3;
          const innerV = (x === 4 || x === COLS - 5) && y >= 4 && y <= ROWS - 5;
          const innerH = (y === 4 || y === ROWS - 5) && x >= 4 && x <= COLS - 5;
          if (!outerV && !outerH && !innerV && !innerH) continue;

          const perimeter = Math.abs(u - 500) / 500 + Math.abs(v - 500) / 500;
          if (perimeter * 0.52 > prog) continue;
          const corner = (x <= 5 || x >= COLS - 6) && (y <= 5 || y >= ROWS - 6);
          const wave = 0.88 + 0.22 * Math.sin(T * 1.5 + (u + v) * 0.014);
          const ch = corner ? "+" : (outerV || innerV) ? "|" : (outerH ? "=" : "-");
          const ci = corner ? 3 : (outerV || outerH) ? (wave > 1.02 ? 3 : 2) : 1;
          tint(x, y, ch, GOLD_FRAME[ci], wave, corner && wave > 1.04);
        }
      }
    }

    // Layer 3: Left Silver-Haired Knight (layered bangs, sculpted profile, steel plate, sleek blade)
    const knightLeftEdge = [[260, 122], [320, 62], [385, 42], [490, 38], [580, 52]];
    function drawKnight(t) {
      const reveal = ease(t / 1.1);
      if (reveal <= 0) return;

      for (let y = 0; y < ROWS; y++) {
        const v = gridV[y];
        if (v < 45 || v > 640) continue;
        for (let x = 0; x < COLS; x++) {
          const u = gridU[x];
          if (u < 36 || u > 430) continue;
          const h = hash(x, y);
          if (h * 0.65 > reveal) continue;

          // Segmented Steel Armor & Pauldron
          const pauldron = ovalInfo(u, v, 118, 415, 130, 132, -0.35);
          const chest = ovalInfo(u, v, 215, 470, 172, 152, 0.14);
          const arm = ovalInfo(u, v, 138, 545, 112, 92, -0.2);
          if ((pauldron.d < 1.0 || chest.d < 1.0 || arm.d < 1.0) && u > trace(knightLeftEdge, v)) {
            const spec = Math.exp(-sq((pauldron.lx + 0.18) * 1.5) - sq((pauldron.ly + 0.25) * 1.5));
            const plateRib = Math.sin(v * 0.105 - u * 0.04) * 0.5 + 0.5;
            const strap = segInfo(u, v, 240, 290, 395, 505).dist < 14 || segInfo(u, v, 70, 345, 295, 555).dist < 12;
            const idx = strap ? 0 : Math.min(4, Math.floor((0.26 + 0.34 * plateRib + 0.58 * spec) * 4.2));
            const ch = strap ? "#" : spec > 0.58 ? "%" : plateRib > 0.6 ? "=" : ":";
            tint(x, y, ch, STEEL[idx], 0.92 + 0.1 * Math.sin(T * 1.4 + u * 0.02), spec > 0.78);
          }

          // Sleek diagonal sword blade across shoulder
          const sw = segInfo(u, v, 36, 154, 366, 488);
          if (sw.dist < 11.5) {
            const edge = Math.abs(sw.side);
            const fuller = edge < 2.6;
            const rim = edge > 7.8;
            const col = fuller ? CRIMSON_EDGE[1] : STEEL[rim ? 4 : 2];
            const ch = rim ? "\\" : fuller ? ":" : "/";
            tint(x, y, ch, col, rim ? 1.12 : 0.94, rim && sw.t < 0.7);
          }

          // Neck & Sculpted Jawline Face
          const neck = ovalInfo(u, v, 206, 292, 62, 62, 0.1);
          const face = ovalInfo(u, v, 242, 212, 92, 84, -0.18);
          if (neck.d < 1.0 && face.d >= 0.95) {
            tint(x, y, ":", KNIGHT_SKIN[0], 0.85);
          }
          if (face.d < 1.0 && !(face.lx > 0.65 && face.ly > 0.45)) {
            const shade = clamp(0.42 + 0.46 * face.lx - 0.16 * face.ly);
            const si = Math.min(3, Math.floor(shade * 3.8));
            let ch = si >= 3 ? "%" : si === 2 ? "=" : ":";
            let col = KNIGHT_SKIN[si];

            const eye = ovalInfo(u, v, 286, 175, 16, 6.5, -0.05);
            const brow = segInfo(u, v, 260, 162, 314, 164);
            const nose = segInfo(u, v, 304, 172, 326, 208);
            const mouth = segInfo(u, v, 286, 232, 319, 231);
            if (eye.d < 1.0) {
              ch = eye.d < 0.45 ? "@" : "-";
              col = eye.d < 0.45 ? "#1b1d22" : "#dfd7cf";
            } else if (brow.dist < 3.6) {
              ch = "_";
              col = KNIGHT_SKIN[0];
            } else if (nose.dist < 4.5 && face.lx > 0.1) {
              ch = "|";
              col = KNIGHT_SKIN[3];
            } else if (mouth.dist < 3.6) {
              ch = "-";
              col = "#6e4e44";
            }
            tint(x, y, ch, col, 0.96);
          }

          // Layered asymmetric silver-ash hair & bangs sweeping over left eye
          const partNotch = Math.exp(-sq((u - 216) / 14)) * Math.max(0, 120 - v);
          const hairCrown = ovalInfo(u, v + partNotch * 0.25, 224, 118, 142, 66, -0.06);
          const bangsLeft = ovalInfo(u, v, 146, 152, 80, 64, 0.48);
          const bangsSweep = segInfo(u, v, 220, 96, 204, 206);
          const bangsRight = ovalInfo(u, v, 266, 134, 60, 48, -0.45);
          if (hairCrown.d < 1.0 || bangsLeft.d < 1.0 || bangsSweep.dist < 24 || bangsRight.d < 1.0) {
            const flow = Math.sin((u - 220) * 0.075 + (v - 110) * 0.045);
            const hi = clamp(0.54 - 0.34 * hairCrown.ly + 0.24 * flow);
            const ci = Math.min(3, Math.floor(hi * 3.8));
            const ch = v > 165 ? "/" : u < 215 ? "(" : ")";
            tint(x, y, ch, KNIGHT_HAIR[ci], 0.94 + 0.08 * flow);
          }
        }
      }
    }

    // Layer 4: Right Dark-Haired Rogue (wavy locks, bronze face, coat, 3 glowing chest vials)
    function drawRogue(t) {
      const reveal = ease(t / 1.1);
      if (reveal <= 0) return;

      const vials = [
        [868, 355, 898, 372],
        [858, 384, 888, 401],
        [848, 413, 878, 430],
      ];

      for (let y = 0; y < ROWS; y++) {
        const v = gridV[y];
        if (v < 36 || v > 620) continue;
        for (let x = 0; x < COLS; x++) {
          const u = gridU[x];
          if (u < 525 || u > 962) continue;
          const h = hash(x, y);
          if (h * 0.65 > reveal) continue;

          // Leather coat & embroidered lapel
          const coat = ovalInfo(u, v, 785, 420, 170, 170, -0.15);
          const collar = segInfo(u, v, 652, 315, 755, 425);
          if (coat.d < 1.0 && v > 275) {
            const filigree = Math.sin(u * 0.14 + Math.sin(v * 0.08)) * Math.cos(v * 0.12);
            const isShoulderFiligree = u > 818 && v < 430 && filigree > 0.42;
            const lapel = collar.dist < 13;
            const ci = isShoulderFiligree ? 4 : lapel ? 3 : Math.min(3, Math.floor(h * 2.4 + (coat.ly < 0 ? 1 : 0)));
            const ch = isShoulderFiligree ? "*" : lapel ? "\\" : h > 0.5 ? "#" : ":";
            tint(x, y, ch, LEATHER[ci], isShoulderFiligree ? 1.02 : 0.92);
          }

          // Neck + subtle gold chain
          const neck = ovalInfo(u, v, 738, 312, 66, 54, 0.1);
          if (neck.d < 1.0) {
            const chain = Math.abs(v - (332 + 0.004 * sq(u - 735))) < 3.5;
            tint(x, y, chain ? "~" : ":", chain ? GOLD_FRAME[2] : ROGUE_SKIN[1], chain ? 1.06 : 0.9);
          }

          // Wavy dark shoulder-length hair locks
          const hairTop = ovalInfo(u, v, 755, 126, 178, 98, 0.05);
          const hairLockL = ovalInfo(u, v, 616, 172, 64, 70, -0.22);
          const hairLockR = ovalInfo(u, v, 892, 194, 68, 96, 0.25);
          const waveContour = Math.sin(v * 0.07 + u * 0.04) * 0.12;
          if (hairTop.d + waveContour < 1.0 || hairLockL.d < 1.0 || hairLockR.d < 1.0) {
            const strand = Math.sin(u * 0.08 - v * 0.06);
            const ci = Math.min(3, Math.floor((0.3 + 0.55 * Math.max(0, strand)) * 3.4));
            const ch = strand > 0.2 ? "S" : strand > -0.25 ? "(" : "#";
            tint(x, y, ch, ROGUE_HAIR[ci], 0.95);
          }

          // Bronze face
          const face = ovalInfo(u, v, 748, 190, 92, 84, 0.14);
          if (face.d < 1.0) {
            const noseBridge = segInfo(u, v, 746, 165, 734, 206);
            const lightSide = clamp(0.48 - 0.24 * face.lx - 0.14 * face.ly + (noseBridge.dist < 8 ? 0.25 : 0));
            const si = Math.min(3, Math.floor(lightSide * 3.7));
            let ch = face.ly > 0.46 ? ";" : si >= 3 ? "%" : "=";
            let col = ROGUE_SKIN[si];

            const eyeL = ovalInfo(u, v, 713, 164, 15, 6);
            const eyeR = ovalInfo(u, v, 782, 160, 15, 6);
            const browL = segInfo(u, v, 692, 149, 732, 152);
            const browR = segInfo(u, v, 764, 148, 804, 144);
            const smile = segInfo(u, v, 712, 232, 768, 226);

            if (eyeL.d < 1.0 || eyeR.d < 1.0) {
              const e = eyeL.d < 1.0 ? eyeL : eyeR;
              ch = e.d < 0.48 ? "@" : "-";
              col = e.d < 0.48 ? EYE_AMBER : "#f0dfc8";
            } else if (browL.dist < 3.8 || browR.dist < 3.8) {
              ch = "~";
              col = ROGUE_HAIR[0];
            } else if (smile.dist < 3.5) {
              ch = "_";
              col = ROGUE_SKIN[0];
            }
            tint(x, y, ch, col, 0.96);
          }

          // Gold hoop earring
          const ear = ovalInfo(u, v, 654, 186, 10, 9);
          if (ear.d > 0.55 && ear.d < 1.05) {
            tint(x, y, "o", GOLD_FRAME[3], 1.12, 1);
          }

          // 3 Glowing Golden-Amber Vials
          for (let vi = 0; vi < vials.length; vi++) {
            const [u0, v0, u1, v1] = vials[vi];
            const vs = segInfo(u, v, u0, v0, u1, v1);
            if (vs.dist < 7.8) {
              const core = vs.dist < 3.8;
              const pulse = 1.05 + 0.16 * Math.sin(T * 2.5 + vi * 0.8);
              tint(x, y, core ? "@" : "=", VIAL_GOLD[core ? 3 : 1], pulse, 1);
            }
          }
        }
      }
    }

    // Layer 5: Center Maiden Gown (flowing marigold drapery, delicate filigree, bodice seams, olive bow)
    const bodiceLeft = [[450, 395], [530, 368], [630, 395], [710, 355], [780, 220], [880, 130], [975, 78]];
    const bodiceRight = [[450, 622], [550, 632], [660, 616], [730, 665], [800, 795], [890, 875], [975, 922]];

    function drawMaidenGown(t) {
      const reveal = ease(t / 1.1);
      if (reveal <= 0) return;

      for (let y = 0; y < ROWS; y++) {
        const v = gridV[y];
        if (v < 430 || v > 978) continue;
        for (let x = 0; x < COLS; x++) {
          const u = gridU[x];
          if (u < 72 || u > 955) continue;
          const h = hash(x, y);
          if (h * 0.65 > reveal) continue;

          const sleeveL = ovalInfo(u, v, 290, 645, 148, 130, -0.35);
          const sleeveR = ovalInfo(u, v, 795, 615, 162, 116, 0.28);
          const inGown = v >= 460 && v <= 975 && u >= trace(bodiceLeft, v) && u <= trace(bodiceRight, v);

          if (sleeveL.d < 1.0 || sleeveR.d < 1.0 || inGown) {
            // Natural flowing vertical/diagonal silk drapery folds flaring gently toward hem
            const flare = 1 - clamp((v - 600) / 700) * 0.35;
            const fold = Math.sin((u - 505) * 0.048 * flare + Math.sin(v * 0.022) * 2.1);
            const subFold = Math.sin(u * 0.095 - v * 0.035) * 0.35;
            const seam = (sleeveL.d > 0.88 && sleeveL.d < 1.0) || (sleeveR.d > 0.88 && sleeveR.d < 1.0);
            const lace = Math.sin(u * 0.24 + v * 0.19) * Math.sin(u * 0.17 - v * 0.23);
            const crest = Math.exp(-sq((v - 605) / 150)) * (sleeveR.d < 1.0 ? 0.34 : sleeveL.d < 1.0 ? 0.24 : 0.22);
            const lum = seam ? 0.12 : clamp(0.38 + 0.28 * fold + 0.12 * subFold + crest + (lace > 0.55 ? 0.14 : 0));
            const bi = Math.min(4, Math.floor(lum * 4.7));
            const ch = seam ? ":" : lace > 0.55 ? "*" : fold > 0.35 ? "~" : fold > -0.15 ? ")" : ":";
            const shimmer = 0.94 + 0.08 * Math.sin(T * 1.4 + (u + v) * 0.01);
            tint(x, y, ch, BROCADE[bi], shimmer, bi === 4 && lace > 0.62);
          }

          // Shoulder strap
          const strap = segInfo(u, v, 365, 462, 428, 520);
          if (strap.dist < 9.5) {
            tint(x, y, "/", HEADBAND[2], 1.0);
          }

          // Olive ribbon bow
          const bowL = ovalInfo(u, v, 368, 514, 32, 14, -0.35);
          const bowR = ovalInfo(u, v, 434, 502, 32, 14, 0.30);
          const bowTailL = segInfo(u, v, 396, 514, 372, 560);
          const bowTailR = segInfo(u, v, 404, 514, 426, 556);
          if (bowL.d < 1.0 || bowR.d < 1.0 || bowTailL.dist < 6 || bowTailR.dist < 6) {
            const rim = bowL.d > 0.72 || bowR.d > 0.72;
            tint(x, y, rim ? "=" : "#", OLIVE[rim ? 3 : 1], 0.98);
          }
        }
      }
    }

    // Layer 6: Maiden Portrait, Tiara, Dove Necklace, Clasped Hands & Plaid Gloves
    function drawMaidenPortrait(t) {
      const reveal = ease(t / 1.1);
      if (reveal <= 0) return;

      for (let y = 0; y < ROWS; y++) {
        const v = gridV[y];
        if (v < 165 || v > 535) continue;
        for (let x = 0; x < COLS; x++) {
          const u = gridU[x];
          if (u < 355 || u > 760) continue;
          const h = hash(x, y);
          if (h * 0.65 > reveal) continue;

          // Warm honey-blonde bob hair
          const bobL = ovalInfo(u, v, 436, 304, 78, 108, 0.16);
          const bobR = ovalInfo(u, v, 638, 298, 40, 88, -0.15);
          const crownHair = ovalInfo(u, v, 535, 224, 134, 66, -0.05);
          if (bobL.d < 1.0 || bobR.d < 1.0 || crownHair.d < 1.0) {
            const strand = Math.sin(u * 0.11 + Math.sin(v * 0.055));
            const ci = Math.min(3, Math.floor((0.48 + 0.42 * strand) * 3.6));
            tint(x, y, strand > 0 ? "(" : "|", MAIDEN_HAIR[ci], 0.96);
          }

          // Neck & upper chest
          const neck = ovalInfo(u, v, 518, 432, 60, 66, -0.08);
          const chest = ovalInfo(u, v, 520, 488, 98, 46, 0.05);
          if (neck.d < 1.0 || chest.d < 1.0) {
            const shade = clamp(0.66 - 0.18 * neck.lx);
            tint(x, y, ":", MAIDEN_SKIN[Math.min(3, Math.floor(shade * 3.6))], 0.94);
          }

          // Beaded gold choker + silver dove pendant
          const choker = Math.abs(v - (438 + 0.003 * sq(u - 515))) < 3.8 && u > 448 && u < 576;
          const chain = segInfo(u, v, 448, 442, 558, 486).dist < 2.8 || segInfo(u, v, 574, 434, 558, 486).dist < 2.8;
          const dove = ovalInfo(u, v, 560, 488, 15, 10, -0.2);
          if (choker) {
            tint(x, y, "o", HEADBAND[2], 1.08, 1);
          } else if (chain) {
            tint(x, y, ".", STEEL[4], 0.95);
          }
          if (dove.d < 1.0) {
            tint(x, y, "v", STEEL[4], 1.14, 1);
          }

          // Porcelain face oval
          const face = ovalInfo(u, v, 554, 326, 94, 74, 0.08);
          if (face.d < 1.0) {
            const cheek = ovalInfo(u, v, 548, 344, 28, 17);
            const nose = segInfo(u, v, 596, 308, 626, 338);
            const eyeL = ovalInfo(u, v, 545, 314, 15, 6.5);
            const eyeR = ovalInfo(u, v, 608, 312, 16, 6.5);
            const browL = segInfo(u, v, 524, 300, 562, 298);
            const browR = segInfo(u, v, 592, 297, 625, 299);
            const lips = ovalInfo(u, v, 602, 366, 18, 7, -0.05);

            let ch = face.lx > 0.15 ? "%" : "=";
            let col = MAIDEN_SKIN[face.lx > 0.15 ? 3 : face.lx > -0.25 ? 2 : 1];

            if (cheek.d < 1.0) {
              col = BLUSH[cheek.d < 0.45 ? 1 : 2];
              ch = ":";
            }
            if (eyeL.d < 1.0 || eyeR.d < 1.0) {
              const e = eyeL.d < 1.0 ? eyeL : eyeR;
              ch = e.d < 0.48 ? "@" : "-";
              col = e.d < 0.48 ? EYE_BLUE : "#faf4f0";
            } else if (browL.dist < 3.2 || browR.dist < 3.2) {
              ch = "~";
              col = MAIDEN_HAIR[0];
            } else if (nose.dist < 4.4) {
              ch = "/";
              col = MAIDEN_SKIN[3];
            } else if (lips.d < 1.0) {
              ch = lips.ly < 0 ? "-" : "=";
              col = BLUSH[0];
            }
            tint(x, y, ch, col, 0.96);
          }

          // Front bob wisps framing face
          const frontLockL = ovalInfo(u, v, 468, 312, 48, 84, 0.22);
          const frontLockR = ovalInfo(u, v, 650, 318, 20, 60, -0.2);
          if ((frontLockL.d < 1.0 && u < 496) || (frontLockR.d < 1.0 && u > 636)) {
            tint(x, y, ")", MAIDEN_HAIR[2], 0.96);
          }

          // Golden arched headband / tiara
          const arcY = 186 + 0.0046 * sq(u - 538);
          if (u > 432 && u < 644 && Math.abs(v - arcY) < 11.5) {
            const topGlint = Math.hypot(u - 538, v - 186) < 15;
            tint(x, y, topGlint ? "*" : "=", HEADBAND[topGlint ? 3 : 2], topGlint ? 1.22 : 1.04, topGlint);
          }

          // Clasped hands + dark olive plaid fingerless gloves
          const gloveL = ovalInfo(u, v, 628, 480, 42, 44, -0.42);
          const gloveR = ovalInfo(u, v, 706, 485, 40, 40, 0.32);
          const handMass = ovalInfo(u, v, 672, 434, 54, 48, 0.12);
          if (handMass.d < 1.0) {
            const fingerSeam = Math.sin((u - 672) * 0.28 + (v - 434) * 0.14);
            const si = Math.min(3, Math.floor((0.64 + 0.32 * fingerSeam) * 3.6));
            tint(x, y, fingerSeam > 0.2 ? "(" : "=", MAIDEN_SKIN[si], 0.98);
          }
          if (gloveL.d < 1.0 || gloveR.d < 1.0) {
            const plaid = Math.abs((u + v * 0.6) % 24 - 12) < 2.6 || Math.abs((u - v * 0.6 + 500) % 24 - 12) < 2.6;
            tint(x, y, plaid ? "+" : "#", OLIVE[plaid ? 3 : 0], 0.98);
          }
        }
      }
    }

    // Layer 7: Sheer Gossamer Veil, Floating Luminous Orbs & Ring Star Flare
    const ORBS = [
      [376, 435, 14, SPARK_WHITE],
      [175, 690, 20, SPARK_WHITE],
      [255, 795, 13, SPARK_WHITE],
      [576, 862, 16, SPARK_WHITE],
      [872, 522, 18, SPARK_WHITE],
      [915, 875, 52, AMBER_ORB[2]],
    ];

    function drawAtmosphere(t) {
      const reveal = ease(t / 1.1);
      if (reveal <= 0) return;

      // Sweeping translucent stardust veil
      for (let y = 0; y < ROWS; y++) {
        const v = gridV[y];
        if (v < 520 || v > 960) continue;
        for (let x = 0; x < COLS; x++) {
          const u = gridU[x];
          const veilCurve = 795 + 108 * Math.sin((u - 150) * 0.0046) - 0.0005 * sq(u - 500);
          const distVeil = Math.abs(v - veilCurve);
          const leftArc = ovalInfo(u, v, 215, 695, 118, 142, -0.35).d;
          const rightArc = ovalInfo(u, v, 810, 680, 102, 145, 0.35).d;
          const inVeil = distVeil < 48 || (leftArc > 0.68 && leftArc < 1.04) || (rightArc > 0.68 && rightArc < 1.04);
          if (!inVeil) continue;

          const h = hash(x + Math.floor(T * 1.5), y);
          const mist = h * reveal;
          if (mist > 0.74) {
            const sparkle = mist > 0.945;
            const ch = sparkle ? "*" : mist > 0.86 ? "+" : ".";
            tint(x, y, ch, VEIL[sparkle ? 3 : 1], 0.88 + 0.22 * Math.sin(T * 2.1 + h * 15), sparkle);
          }
        }
      }

      // Floating luminous orbs & bottom-right warm amber orb
      for (let oi = 0; oi < ORBS.length; oi++) {
        const [ou, ov, orad, ocol] = ORBS[oi];
        const pulse = 0.9 + 0.15 * Math.sin(T * 1.9 + oi * 1.3);
        const rad = orad * reveal * pulse;
        const x0 = Math.max(0, X(ou - rad) - 1);
        const x1 = Math.min(COLS - 1, X(ou + rad) + 1);
        const y0 = Math.max(0, Y(ov - rad) - 1);
        const y1 = Math.min(ROWS - 1, Y(ov + rad) + 1);
        for (let y = y0; y <= y1; y++) {
          for (let x = x0; x <= x1; x++) {
            const d = Math.hypot((gridU[x] - ou) * 0.726, gridV[y] - ov);
            if (d > rad) continue;
            const norm = 1 - d / rad;
            const isAmber = oi === ORBS.length - 1;
            const col = isAmber ? AMBER_ORB[norm > 0.65 ? 3 : norm > 0.3 ? 2 : 1] : ocol;
            const ch = norm > 0.68 ? "@" : norm > 0.35 ? "*" : ".";
            tint(x, y, ch, col, 0.72 + 0.5 * norm, norm > 0.45);
          }
        }
      }

      // Ring 4-point star flare (u=716, v=435)
      const ru = 716;
      const rv = 435;
      const starPulse = (0.9 + 0.18 * Math.sin(T * 3.1)) * reveal;
      const rx0 = Math.max(0, X(ru - 84));
      const rx1 = Math.min(COLS - 1, X(ru + 84));
      const ry0 = Math.max(0, Y(rv - 60));
      const ry1 = Math.min(ROWS - 1, Y(rv + 60));
      for (let y = ry0; y <= ry1; y++) {
        for (let x = rx0; x <= rx1; x++) {
          const du = (gridU[x] - ru) * 0.726;
          const dv = gridV[y] - rv;
          const d = Math.hypot(du, dv);
          const beamH = Math.abs(dv) < 5.5 && Math.abs(du) < 58 * starPulse;
          const beamV = Math.abs(du) < 4.5 && Math.abs(dv) < 42 * starPulse;
          if (d < 13 * starPulse) {
            tint(x, y, "@", SPARK_WHITE, 1.25, 1);
          } else if (beamH || beamV) {
            const falloff = 1 - d / 60;
            if (falloff > 0.14) {
              tint(x, y, beamH ? "-" : "|", SPARK_WHITE, 0.8 + 0.45 * falloff, 1);
            }
          }
        }
      }
    }

    const layers = [
      [0.0, drawBackdrop],
      [0.4, drawFrame],
      [0.9, drawKnight],
      [1.6, drawRogue],
      [2.3, drawMaidenGown],
      [3.0, drawMaidenPortrait],
      [3.8, drawAtmosphere],
    ];

    function render(time) {
      T = time;
      glyphs.fill(undefined);
      for (let i = 0; i < layers.length; i++) {
        const [offset, fn] = layers[i];
        if (T >= offset) fn(T - offset);
      }
      paint();
    }

    return { render };
  };
})();
