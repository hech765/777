(function () {
  window.Showcase777 = window.Showcase777 || {};
  const ASCII_SONGS = [
    { id: 0, name: "Alison", c1: [0.96, 0.45, 0.71], c2: [0.98, 0.75, 0.35], c3: [0.45, 0.72, 0.98] },
    { id: 1, name: "When the Sun Hits", c1: [1.0, 0.94, 0.6], c2: [0.98, 0.58, 0.12], c3: [0.92, 0.22, 0.16] },
    { id: 2, name: "Souvlaki Space Station", c1: [0.51, 0.55, 0.98], c2: [0.76, 0.48, 0.98], c3: [0.14, 0.85, 0.94] },
    { id: 3, name: "Machine Gun", c1: [0.18, 0.84, 0.75], c2: [0.35, 0.62, 0.96], c3: [0.82, 0.88, 0.96] },
    { id: 4, name: "40 Days", c1: [0.98, 0.58, 0.24], c2: [0.96, 0.26, 0.42], c3: [0.99, 0.88, 0.32] },
    { id: 5, name: "Sing", c1: [0.4, 0.92, 0.96], c2: [0.66, 0.55, 0.98], c3: [0.42, 0.92, 0.72] },
    { id: 6, name: "Dagger", c1: [0.92, 0.9, 0.86], c2: [0.58, 0.54, 0.5], c3: [0.85, 0.48, 0.12] }
  ];
  window.Showcase777.ASCII_SONGS = ASCII_SONGS;

  window.Showcase777.createWebGLEngine = function (glCanvas) {
    const gl = glCanvas.getContext('webgl', { alpha: false, antialias: false, preserveDrawingBuffer: true });
    let glPrograms = {};
    let glReady = false;
    if (gl) {
      const atlasC = document.createElement('canvas');
      atlasC.width = 512; atlasC.height = 32;
      const aCtx = atlasC.getContext('2d');
      aCtx.fillStyle = '#000000'; aCtx.fillRect(0, 0, 512, 32);
      const ATLAS_CHARS = ' .,:;-=+*#%@08$M';
      aCtx.font = 'bold 24px monospace'; aCtx.textAlign = 'center'; aCtx.textBaseline = 'middle'; aCtx.fillStyle = '#FFFFFF';
      for (let i = 0; i < 16; i++) aCtx.fillText(ATLAS_CHARS[i], i * 32 + 16, 17);
      const atlasTex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, atlasTex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasC);
      const quadBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const VS = `attribute vec2 a_pos; varying vec2 v_uv; void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }`;
      const FS_0 = `
        precision highp float;
        varying vec2 v_uv;
        uniform float u_time;
        uniform vec2 u_res;
        uniform sampler2D u_atlas;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }

        float sdCapsule(vec2 p, vec2 a, vec2 b, float r) {
          vec2 pa = p - a, ba = b - a;
          float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
          return length(pa - ba * h) - r;
        }

        void main() {
          vec2 uv = v_uv;
          vec2 grid = vec2(104.0, 68.0);
          vec2 cell = floor(uv * grid);
          vec2 cellUv = fract(uv * grid);
          vec2 p = (cell + 0.5) / grid;
          float aspect = u_res.x / max(u_res.y, 1.0);
          p = vec2((p.x - 0.5) * aspect, p.y * 0.94 + 0.03);

          float breath = sin(u_time * 1.35);
          float tilt = breath * 0.015;

          // Left figure (rose-pink silhouette, leaning right)
          float dHeadL = length((p - vec2(-0.11 + tilt, 0.64)) * vec2(1.4, 1.15)) - 0.13;
          float dBodyL = sdCapsule(p, vec2(-0.14, 0.12), vec2(-0.07 + tilt, 0.52), 0.17);
          float dArmL  = sdCapsule(p, vec2(-0.05, 0.44), vec2(0.14, 0.47 + tilt), 0.065);
          float dL = min(min(dHeadL, dBodyL), dArmL);

          // Right figure (cobalt-blue silhouette, leaning in gently)
          float dHeadR = length((p - vec2(0.13 - tilt, 0.70)) * vec2(1.4, 1.15)) - 0.13;
          float dBodyR = sdCapsule(p, vec2(0.16, 0.12), vec2(0.09 - tilt, 0.56), 0.17);
          float dArmR  = sdCapsule(p, vec2(0.06, 0.42), vec2(-0.12, 0.45 - tilt), 0.065);
          float dR = min(min(dHeadR, dBodyR), dArmR);

          float valL = smoothstep(0.10, -0.14, dL);
          float valR = smoothstep(0.10, -0.14, dR);

          // Rim & grain shimmer
          float shimmer = (hash(cell + floor(u_time * 8.0) * 0.01) - 0.5) * 0.14;
          float bgDust = smoothstep(0.92, 1.0, hash(cell)) * 0.24;
          float density = clamp(max(valL, valR) + shimmer * max(valL, valR) + bgDust, 0.0, 0.99);

          float charIdx = floor(density * 14.0) + 1.0;
          if (density < 0.08) charIdx = 0.0;
          vec2 aUv = vec2((charIdx + cellUv.x) / 16.0, 1.0 - cellUv.y);
          float glyph = texture2D(u_atlas, aUv).r;

          vec3 pink = vec3(1.0, 0.30, 0.55) * (0.85 + 0.25 * breath);
          vec3 blue = vec3(0.24, 0.51, 0.98) * (0.85 - 0.25 * breath);
          float mixFactor = valR / (valL + valR + 0.0001);
          vec3 col = mix(pink, blue, mixFactor) * (0.28 + density * 0.92);
          if (max(valL, valR) < 0.08) col = vec3(0.32, 0.36, 0.44);

          vec3 finalCol = mix(vec3(0.02, 0.02, 0.03), col, glyph);
          gl_FragColor = vec4(finalCol, 1.0);
        }
      `;
      const FS_4 = `
        precision highp float;
        varying vec2 v_uv;
        uniform float u_time;
        uniform vec2 u_res;

        void main() {
          float aspect = u_res.x / u_res.y;
          vec2 uv = (v_uv - 0.5) * vec2(aspect, 1.0);
          float cycle = mod(u_time * 0.48, 12.0);
          float zoom = pow(2.1, cycle);
          vec2 center = vec2(-0.743643887037151, 0.131825904205330);
          vec2 c = center + uv * (1.8 / zoom);

          vec2 z = vec2(0.0);
          float iter = 0.0;
          const float MAX_IT = 220.0;
          for (int i = 0; i < 220; i++) {
            float x2 = z.x * z.x;
            float y2 = z.y * z.y;
            if (x2 + y2 > 64.0) break;
            z = vec2(x2 - y2 + c.x, 2.0 * z.x * z.y + c.y);
            iter += 1.0;
          }

          if (iter >= MAX_IT) {
            gl_FragColor = vec4(0.035, 0.035, 0.045, 1.0);
            return;
          }

          float logZn = log(dot(z, z)) * 0.5;
          float nu = log(logZn / log(2.0)) / log(2.0);
          float smoothIter = iter + 1.0 - nu;
          float t = smoothIter * 0.065;

          // zoomingfractal.com signature terracotta-peach, plum, olive-gold, cyan-gold palette
          vec3 peach = vec3(0.906, 0.635, 0.565);
          vec3 plum  = vec3(0.32, 0.18, 0.38);
          vec3 olive = vec3(0.62, 0.58, 0.28);
          vec3 cyan  = vec3(0.30, 0.78, 0.86);

          float m = fract(t * 0.38);
          vec3 col = m < 0.25 ? mix(peach, plum, m * 4.0)
                   : m < 0.50 ? mix(plum, cyan, (m - 0.25) * 4.0)
                   : m < 0.75 ? mix(cyan, olive, (m - 0.50) * 4.0)
                   : mix(olive, peach, (m - 0.75) * 4.0);

          float edge = smoothstep(0.0, 22.0, smoothIter);
          col = mix(peach, col, edge);
          gl_FragColor = vec4(col, 1.0);
        }
      `;
      const FS_5 = `
        precision highp float;
        varying vec2 v_uv;
        uniform float u_time;
        uniform vec2 u_res;
        uniform sampler2D u_atlas;
        uniform float u_song;
        uniform vec3 u_c1;
        uniform vec3 u_c2;
        uniform vec3 u_c3;

        void main() {
          vec2 grid = vec2(114.0, 62.0);
          vec2 cell = floor(v_uv * grid);
          vec2 cellUv = fract(v_uv * grid);
          vec2 p = (cell + 0.5) / grid - 0.5;
          p.x *= u_res.x / u_res.y;

          float r = length(p);
          float a = atan(p.y, p.x);
          float v = 0.0;

          if (u_song < 0.5) {
            // Alison: drifting aurora silk
            v = 0.5 + 0.5 * sin(p.x * 5.0 + cos(p.y * 4.5 + u_time * 1.1) + u_time * 1.3);
          } else if (u_song < 1.5) {
            // When the Sun Hits: radial solar flare
            v = 0.5 + 0.5 * sin(r * 14.0 - u_time * 2.8 + sin(a * 6.0 + u_time * 0.9) * 1.2);
          } else if (u_song < 2.5) {
            // Souvlaki Space Station: polar dub-echo tunnel
            v = 0.5 + 0.5 * sin(3.5 / (r + 0.12) - u_time * 2.4 + a * 3.0);
          } else if (u_song < 3.5) {
            // Machine Gun: submerged water interference
            v = 0.5 + 0.5 * sin(p.x * 11.0 + u_time * 1.6) * cos(p.y * 10.0 - u_time * 1.4);
          } else if (u_song < 4.5) {
            // 40 Days: summer plasma swirl
            v = 0.5 + 0.25 * sin(p.x * 8.0 + u_time * 2.1) + 0.25 * cos(p.y * 9.0 - u_time * 1.8 + r * 4.0);
          } else if (u_song < 5.5) {
            // Sing: hypnotic ambient waves
            v = 0.5 + 0.5 * sin(p.y * 12.0 + sin(p.x * 6.0 + u_time) * 2.2 - u_time * 1.5);
          } else {
            // Dagger: quiet glowing ember
            v = clamp(0.95 - r * 1.1, 0.0, 1.0) * (0.55 + 0.45 * sin(p.y * 12.0 + u_time * 1.8));
          }

          float charIdx = floor(clamp(v, 0.0, 0.99) * 15.0);
          vec2 aUv = vec2((charIdx + cellUv.x) / 16.0, 1.0 - cellUv.y);
          float glyph = texture2D(u_atlas, aUv).r;

          float cm = fract(v * 1.8 + u_time * 0.12);
          vec3 col = cm < 0.33 ? mix(u_c1, u_c2, cm * 3.0)
                   : cm < 0.66 ? mix(u_c2, u_c3, (cm - 0.33) * 3.0)
                   : mix(u_c3, u_c1, (cm - 0.66) * 3.0);
          col *= (0.35 + v * 0.95);

          gl_FragColor = vec4(mix(vec3(0.025, 0.028, 0.035), col, glyph), 1.0);
        }
      `;
      const FS_6 = `
        precision highp float;
        varying vec2 v_uv;
        uniform float u_time;
        uniform vec2 u_res;

        float latticeDist(vec3 p) {
          vec3 q = mod(p + 1.5, 3.0) - 1.5;
          // Cubic frame beams
          float bx = length(q.yz) - 0.055;
          float by = length(q.xz) - 0.055;
          float bz = length(q.xy) - 0.055;
          // Diagonal X-bracing trusses
          float d1 = abs(q.x - q.y) * 0.707;
          float d2 = abs(q.x + q.y) * 0.707;
          float braceZ = min(max(d1, abs(q.z)) - 0.03, max(d2, abs(q.z)) - 0.03);
          return min(min(bx, min(by, bz)), braceZ);
        }

        float nodeDist(vec3 p) {
          vec3 q = mod(p + 1.5, 3.0) - 1.5;
          return length(q) - 0.12;
        }

        void main() {
          vec2 uv = (v_uv - 0.5) * vec2(u_res.x / u_res.y, 1.0);
          vec3 ro = vec3(sin(u_time * 0.25) * 0.8 + 1.5, cos(u_time * 0.2) * 0.7 + 1.5, u_time * 2.1);
          vec3 rd = normalize(vec3(uv.x + sin(u_time * 0.18) * 0.08, uv.y + cos(u_time * 0.14) * 0.06, 1.15));

          float tDist = 0.0;
          float glow = 0.0;
          float hitNode = 0.0;
          float hitFrame = 0.0;

          for (int i = 0; i < 64; i++) {
            vec3 pos = ro + rd * tDist;
            float dn = nodeDist(pos);
            float df = latticeDist(pos);
            float d = min(dn, df);
            glow += 0.016 / (0.045 + dn * dn * 14.0);
            if (d < 0.012) {
              if (dn <= df) hitNode = 1.0;
              else hitFrame = 1.0;
              break;
            }
            tDist += max(0.035, d * 0.85);
            if (tDist > 26.0) break;
          }

          vec3 fogCol = vec3(0.055, 0.082, 0.106); // #0E151B slate-navy
          vec3 trussCol = vec3(0.11, 0.14, 0.17);
          vec3 cyanNode = vec3(0.72, 0.95, 1.0);

          float fogFactor = 1.0 - exp(-tDist * 0.085);
          vec3 col = fogCol;
          if (hitNode > 0.5) col = vec3(0.95, 0.99, 1.0);
          else if (hitFrame > 0.5) col = mix(trussCol, fogCol, fogFactor);

          col += cyanNode * clamp(glow * 0.68, 0.0, 1.3);
          col = mix(col, fogCol, clamp(fogFactor * 0.82, 0.0, 0.92));

          gl_FragColor = vec4(col, 1.0);
        }
      `;
      function compileShader(type, src) {
        const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s;
      }
      function buildProgram(fsSrc) {
        const p = gl.createProgram();
        gl.attachShader(p, compileShader(gl.VERTEX_SHADER, VS));
        gl.attachShader(p, compileShader(gl.FRAGMENT_SHADER, fsSrc));
        gl.linkProgram(p);
        return {
          prog: p, pos: gl.getAttribLocation(p, 'a_pos'),
          uTime: gl.getUniformLocation(p, 'u_time'), uRes: gl.getUniformLocation(p, 'u_res'),
          uAtlas: gl.getUniformLocation(p, 'u_atlas'), uSong: gl.getUniformLocation(p, 'u_song'),
          uC1: gl.getUniformLocation(p, 'u_c1'), uC2: gl.getUniformLocation(p, 'u_c2'), uC3: gl.getUniformLocation(p, 'u_c3'),
        };
      }
      try {
        glPrograms[0] = buildProgram(FS_0);
        glPrograms[4] = buildProgram(FS_4);
        glPrograms[5] = buildProgram(FS_5);
        glPrograms[6] = buildProgram(FS_6);
        glReady = true;
      } catch { glReady = false; }
    }
    return {
      isReady: () => glReady,
      render(id, w, h, t, songIdx) {
        if (!glReady || !glPrograms[id]) return false;
        if (glCanvas.width !== w || glCanvas.height !== h) { glCanvas.width = w; glCanvas.height = h; }
        gl.viewport(0, 0, w, h);
        const p = glPrograms[id];
        gl.useProgram(p.prog);
        gl.enableVertexAttribArray(p.pos);
        gl.vertexAttribPointer(p.pos, 2, gl.FLOAT, false, 0, 0);
        if (p.uTime) gl.uniform1f(p.uTime, t);
        if (p.uRes) gl.uniform2f(p.uRes, w, h);
        if (p.uAtlas) gl.uniform1i(p.uAtlas, 0);
        if (id === 5) {
          const s = ASCII_SONGS[songIdx] || ASCII_SONGS[0];
          gl.uniform1f(p.uSong, s.id);
          gl.uniform3f(p.uC1, s.c1[0], s.c1[1], s.c1[2]);
          gl.uniform3f(p.uC2, s.c2[0], s.c2[1], s.c2[2]);
          gl.uniform3f(p.uC3, s.c3[0], s.c3[1], s.c3[2]);
        }
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        return true;
      }
    };
  };
})();
