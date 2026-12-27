const WHATSAPP = "557996461452";
const link = m => "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(m);
const liga = () => document.querySelectorAll("[data-msg]").forEach(a => {
  a.href = link(a.dataset.msg);
  a.target = "_blank";
  a.rel = "noopener";
});

let atual = "Quartzo rosa", peca = "colar";
const pedir = document.getElementById("pedir");
const chips = document.getElementById("chips");
const carta = document.getElementById("carta");

function joia() {
  const s = document.getElementById("joia");
  const col = peca === "colar";
  let h = "";
  for (let i = 0; i < 30; i++) {
    const a = i / 30 * Math.PI * 2;
    const x = 150 + 95 * Math.cos(a);
    const y = (col ? 110 : 140) + (col ? 100 : 95) * Math.sin(a);
    h += `<circle class="conta" style="animation-delay:${i * 25}ms" cx="${x}" cy="${y}" r="9"/>`;
  }
  h += `<g class="pingente"><path d="M150 ${col ? 208 : 233}l17 18v35l-17 22-17-22v-35z"/></g>`;
  s.innerHTML = h;
  if (pedir) pedir.dataset.msg = `Oi! Vocês têm ${peca} com ${atual}?`;
}

document.querySelectorAll("[data-p]").forEach(b => {
  b.addEventListener("click", () => {
    peca = b.dataset.p;
    document.querySelectorAll("[data-p]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    joia();
    liga();
  });
});

const P = {
  Amor: ["Quartzo rosa", "Ligado ao carinho e ao amor-próprio.", "#e59ab0"],
  Calma: ["Ametista", "Associada à serenidade.", "#8a5bb5"],
  "Proteção": ["Turmalina negra", "Tradicionalmente usada como amuleto de proteção.", "#222"],
  Prosperidade: ["Citrino", "Ligado à alegria e à abundância.", "#e0a526"],
  "Renovação": ["Quartzo verde", "Associado a novos começos.", "#4f9d6e"]
};

function escolhe(k, b) {
  const [n, t, c] = P[k];
  const d = document.getElementById("pedra");
  document.querySelectorAll("#chips button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
  d.style.setProperty("--cor", c);
  d.innerHTML = `<h3>${n}</h3><p>${t}</p><a data-msg="Oi! Quero conhecer ${n}">Perguntar sobre ${n}</a>`;
  d.classList.remove("muda");
  void d.offsetWidth;
  d.classList.add("muda");
  document.body.style.setProperty("--cor", c);
  atual = n;
  joia();
  liga();
}

Object.keys(P).forEach((k, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = k;
  b.addEventListener("click", () => escolhe(k, b));
  chips.append(b);
  if (!i) escolhe(k, b);
});

// === Cartas de Tarô 3D (clique para virar e desvirar) ===
document.querySelectorAll(".carta-tarot").forEach(b => {
  b.addEventListener("click", () => {
    const jaAberta = b.classList.contains("revelada");
    document.querySelectorAll(".carta-tarot").forEach(x => x.classList.remove("revelada"));
    if (!jaAberta) {
      b.classList.add("revelada");
      carta.textContent = "";
      requestAnimationFrame(() => { carta.textContent = b.dataset.c; });
    } else {
      carta.textContent = "";
    }
  });
});

// === Revelação suave das seções ao rolar ===
const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!calmo) {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visto");
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll("section:not(.topo)").forEach(s => {
    s.classList.add("revela");
    obs.observe(s);
  });
}

// === Fadinha viva ===
(() => {
  const cv = document.getElementById("fada");
  if (!cv) return;
  const x = cv.getContext("2d");
  const img = new Image();
  const W = 720, H = 960;
  cv.width = W;
  cv.height = H;
  const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let px = 0, py = 0, sx = 0, sy = 0, ver = true;

  img.onerror = () => { if (!img.src.endsWith("guia.png")) img.src = "guia.png"; };
  img.src = "fada.png";

  window.addEventListener("pointermove", e => {
    px = e.clientX / innerWidth - 0.5;
    py = e.clientY / innerHeight - 0.5;
  }, { passive: true });

  new IntersectionObserver(l => { ver = l[0].isIntersecting; }).observe(cv);

  const particulas = Array.from({ length: 42 }, () => ({
    a: Math.random() * 6.28,
    r: 0.25 + Math.random() * 0.25,
    v: 0.1 + Math.random() * 0.25,
    s: 1 + Math.random() * 3
  }));

  function quadro(ms) {
    const t = parado ? 0 : ms / 1000;
    if (!parado) requestAnimationFrame(quadro);
    if (!ver || !img.complete || !img.naturalWidth) return;
    sx += (px - sx) * 0.05;
    sy += (py - sy) * 0.05;
    x.clearRect(0, 0, W, H);
    const k = Math.min(W * 0.92 / img.width, H * 0.92 / img.height);
    const w = img.width * k, h = img.height * k;
    const f = 1 + Math.sin(t * 1.6) * 0.008;
    const ox = (W - w) / 2 + sx * 16;
    const oy = (H - h) / 2 + Math.sin(t * 1.1) * 12 + sy * 10;
    const N = 140;
    for (let i = 0; i < N; i++) {
      const u = i / N;
      const forca = Math.pow(Math.max(0, u - 0.3), 1.6) * 16;
      const d = Math.sin(t * 1.8 - u * 7) * forca;
      const l = w * (1 + (f - 1) * Math.sin(u * 3.14));
      x.drawImage(img, 0, u * img.height, img.width, img.height / N, ox + d - (l - w) / 2, oy + u * h, l, h / N + 1);
    }
    for (const p of particulas) {
      const a = p.a + t * p.v;
      x.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(t * 2 + p.a));
      x.fillStyle = "#e8c66a";
      x.beginPath();
      x.arc(W / 2 + Math.cos(a) * p.r * W * 1.5, H / 2 + Math.sin(a * 1.3) * p.r * H, p.s, 0, 7);
      x.fill();
    }
    x.globalAlpha = 1;
  }

  if (parado) img.onload = () => quadro(0);
  else requestAnimationFrame(quadro);
})();

// === Rastro luminoso no mouse E no toque (mobile) ===
function initPageCursorTrail() {
  const canvas = document.querySelector(".page-cursor-trail");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const colors = ["#d5b36b", "#cbb4e8", "#e59ab0", "#8a5bb5", "#f6e8c9"];
  const sprites = colors.map(hex => {
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 96;
    const g = sprite.getContext("2d");
    const gradient = g.createRadialGradient(48, 48, 0, 48, 48, 48);
    const rgb = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
    gradient.addColorStop(0, "rgba(255,255,255,.72)");
    gradient.addColorStop(0.14, `rgba(${rgb.join(",")},.58)`);
    gradient.addColorStop(0.45, `rgba(${rgb.join(",")},.24)`);
    gradient.addColorStop(1, `rgba(${rgb.join(",")},0)`);
    g.fillStyle = gradient;
    g.fillRect(0, 0, 96, 96);
    return sprite;
  });

  let points = [], last = null, distance = 0, frame = 0, enabled = false, scale = 1;

  function resize() {
    scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(window.innerWidth * scale);
    canvas.height = Math.round(window.innerHeight * scale);
    if (points.length && !frame) frame = requestAnimationFrame(draw);
  }

  function draw(now) {
    frame = 0;
    if (!enabled) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.scale(scale, scale);
    ctx.globalCompositeOperation = "lighter";
    points = points.filter(p => now - p.time < 900);
    for (const p of points) {
      const life = Math.max(0, 1 - (now - p.time) / 900);
      const radius = 22 * (0.72 + 0.28 * life);
      ctx.globalAlpha = 0.42 * life * life;
      ctx.drawImage(sprites[p.color], p.x - radius, p.y - radius, radius * 2, radius * 2);
    }
    ctx.restore();
    if (points.length) frame = requestAnimationFrame(draw);
  }

  function addPoint(x, y) {
    const time = performance.now();
    if (last && time - last.time < 120) {
      const dx = x - last.x, dy = y - last.y;
      const length = Math.hypot(dx, dy);
      const steps = Math.min(40, Math.ceil(length / 8));
      for (let i = 1; i <= steps; i++) {
        distance += length / Math.max(steps, 1);
        points.push({
          x: last.x + dx * i / steps,
          y: last.y + dy * i / steps,
          time,
          color: Math.floor(distance / 55) % colors.length
        });
      }
    } else {
      points.push({ x, y, time, color: Math.floor(distance / 55) % colors.length });
    }
    last = { x, y, time };
    if (points.length > 260) points.splice(0, points.length - 260);
    if (points.length && !frame) frame = requestAnimationFrame(draw);
  }

  function onPointer(event) {
    for (const sample of (event.getCoalescedEvents?.() || [event])) {
      addPoint(sample.clientX, sample.clientY);
    }
  }

  function onTouch(event) {
    if (event.touches && event.touches.length) {
      addPoint(event.touches[0].clientX, event.touches[0].clientY);
    }
  }

  function resetLast() { last = null; }

  function syncMotion() {
    enabled = !motion.matches;
    if (enabled) {
      resize();
      window.addEventListener("pointermove", onPointer, { passive: true });
      window.addEventListener("pointerdown", onPointer, { passive: true });
      window.addEventListener("touchmove", onTouch, { passive: true });
      window.addEventListener("touchend", resetLast, { passive: true });
      window.addEventListener("pointerout", e => { if (!e.relatedTarget) resetLast(); });
    } else {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchend", resetLast);
      cancelAnimationFrame(frame);
      frame = 0;
      points = [];
      last = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  window.addEventListener("resize", resize);
  motion.addEventListener("change", syncMotion);
  syncMotion();
}
initPageCursorTrail();

// === Neblina interativa (WebGL2) ===
function initHeroFog(heroElement, overrides = {}) {
  if (!heroElement) return;
  if (heroElement._fogCleanup) heroElement._fogCleanup();
  const canvas = heroElement.querySelector(".hero-fog");
  if (!canvas) return;
  const settings = {
    scale: 1, speed: 0.55, cover: 0.15, density: 2.5, shading: 0.12,
    opacity: 0.55, shadow: 0.06, shadowOffsetX: 200, shadowOffsetY: -10,
    shadowSoftness: 1, wind: 0.65, windRadius: 340, quality: 1,
    color: [0.92, 0.86, 0.98],
    ...overrides
  };
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let gl, observer, resizeObserver, raf = 0, visible = false, lastTime = 0, previous = null, disposed = false;
  let fieldTarget = null, windTargets = [], windIndex = 0, programs = [], resources = [];
  const strokes = [];

  function fallback() {
    canvas.classList.add("fog-fallback");
    canvas.style.opacity = "1";
  }

  const vertex = `#version 300 es
  precision highp float;out vec2 v_uv;
  void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v_uv=p;gl_Position=vec4(p*2.-1.,0.,1.);}`;
  const fieldShader = `#version 300 es
  precision highp float;in vec2 v_uv;out vec4 outColor;
  uniform vec2 u_resolution,u_offset;uniform float u_time,u_scale,u_density,u_cover,u_softness;
  float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){return .48*noise(p)+.27*noise(p*2.03)+.15*noise(p*4.07)+.10*noise(p*8.11);}
  void main(){vec2 p=v_uv*vec2(u_resolution.x/u_resolution.y,1.)*u_density/u_scale;
    float n=fbm(p+vec2(u_time*.065,-u_time*.022));
    n+=.12*(fbm(p*1.7-vec2(u_time*.041,u_time*.017))-.5);
    float shade=fbm(p+u_offset/u_resolution*u_density*u_softness+vec2(u_time*.065,-u_time*.022));
    float coverage=smoothstep(u_cover+.20,u_cover+.70,n);
    outColor=vec4(coverage,shade,n,1.);}`;
  const windShader = `#version 300 es
  precision highp float;in vec2 v_uv;out vec4 outColor;
  uniform sampler2D u_previous;uniform vec2 u_resolution;uniform float u_decay,u_radius;
  uniform int u_count;uniform vec4 u_strokes[16];
  void main(){float w=texture(u_previous,v_uv).r*u_decay;
    for(int i=0;i<16;i++){if(i>=u_count)break;vec2 a=u_strokes[i].xy,b=u_strokes[i].zw;
      vec2 p=v_uv*u_resolution,aa=a*u_resolution,bb=b*u_resolution,d=bb-aa;
      float t=clamp(dot(p-aa,d)/max(dot(d,d),.001),0.,1.);
      float distanceToTrail=length(p-aa-t*d);
      w=max(w,exp(-pow(distanceToTrail/max(u_radius,1.),2.)*2.5));}
    outColor=vec4(w,0.,0.,1.);}`;
  const compositeShader = `#version 300 es
  precision highp float;in vec2 v_uv;out vec4 outColor;
  uniform sampler2D u_field,u_windMap;uniform vec3 u_color;
  uniform float u_opacity,u_shading,u_shadow,u_wind;
  void main(){vec3 f=texture(u_field,v_uv).rgb;
    float cleared=texture(u_windMap,v_uv).r;
    float depth=clamp(.70+u_shading*(f.b-.5)*2.-u_shadow*f.g,0.,1.);
    float alpha=clamp(f.r*depth*u_opacity*(1.-cleared*u_wind),0.,1.);
    vec3 lit=u_color*(.85+.15*f.b);
    outColor=vec4(lit,alpha);}`;

  function makeProgram(fragment) {
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error("Fog shader unavailable");
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error("Fog program unavailable");
    programs.push(program);
    return program;
  }

  function target(w, h) {
    const texture = gl.createTexture(), framebuffer = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error("Fog framebuffer unavailable");
    const item = { texture, framebuffer };
    resources.push(item);
    return item;
  }

  function uniform(program, name) { return gl.getUniformLocation(program, name); }
  function tex(unit, texture) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, texture); }
  function clearTargets() {
    for (const item of resources) { gl.deleteTexture(item.texture); gl.deleteFramebuffer(item.framebuffer); }
    resources = []; fieldTarget = null; windTargets = []; windIndex = 0;
  }

  let fieldProgram, windProgram, compositeProgram;
  try {
    gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: false, antialias: false });
    if (!gl) throw new Error("WebGL2 unavailable");
    fieldProgram = makeProgram(fieldShader);
    windProgram = makeProgram(windShader);
    compositeProgram = makeProgram(compositeShader);
  } catch (e) {
    fallback();
    return { setOptions(options) { Object.assign(settings, options); }, resize() {}, destroy() {} };
  }

  function resize() {
    if (disposed) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2) * settings.quality;
    const w = Math.min(2048, Math.max(1, Math.round(rect.width * dpr)));
    const h = Math.min(2048, Math.max(1, Math.round(rect.height * dpr)));
    if (canvas.width !== w || canvas.height !== h || !fieldTarget) {
      canvas.width = w; canvas.height = h;
      clearTargets();
      fieldTarget = target(w, h);
      windTargets = [target(w, h), target(w, h)];
      for (const item of windTargets) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, item.framebuffer);
        gl.viewport(0, 0, w, h);
        gl.clearColor(0, 0, 0, 1);
        gl.clear(gl.COLOR_BUFFER_BIT);
      }
    }
    if (visible) render(performance.now(), true);
  }

  function render(now, once = false) {
    raf = 0;
    if (!visible || disposed || !fieldTarget) return;
    const delta = lastTime ? Math.min(100, now - lastTime) : 16;
    lastTime = now;
    const w = canvas.width, h = canvas.height;
    gl.disable(gl.BLEND); gl.viewport(0, 0, w, h);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fieldTarget.framebuffer); gl.useProgram(fieldProgram);
    gl.uniform2f(uniform(fieldProgram, "u_resolution"), w, h);
    gl.uniform2f(uniform(fieldProgram, "u_offset"), settings.shadowOffsetX, settings.shadowOffsetY);
    gl.uniform1f(uniform(fieldProgram, "u_time"), reduced.matches ? 0 : now * 0.001 * settings.speed);
    for (const key of ["scale", "density", "cover"]) gl.uniform1f(uniform(fieldProgram, "u_" + key), settings[key]);
    gl.uniform1f(uniform(fieldProgram, "u_softness"), settings.shadowSoftness);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    const next = 1 - windIndex;
    gl.bindFramebuffer(gl.FRAMEBUFFER, windTargets[next].framebuffer); gl.useProgram(windProgram);
    tex(0, windTargets[windIndex].texture);
    gl.uniform1i(uniform(windProgram, "u_previous"), 0);
    gl.uniform2f(uniform(windProgram, "u_resolution"), w, h);
    gl.uniform1f(uniform(windProgram, "u_decay"), reduced.matches ? 1 : Math.exp(-delta / 350));
    gl.uniform1f(uniform(windProgram, "u_radius"), settings.windRadius * Math.min(window.devicePixelRatio || 1, 2) * settings.quality * 0.4);
    gl.uniform1i(uniform(windProgram, "u_count"), reduced.matches ? 0 : strokes.length);
    if (strokes.length) gl.uniform4fv(uniform(windProgram, "u_strokes[0]"), new Float32Array(strokes.flat()));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    strokes.length = 0; windIndex = next;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.useProgram(compositeProgram);
    tex(0, fieldTarget.texture); tex(1, windTargets[windIndex].texture);
    gl.uniform1i(uniform(compositeProgram, "u_field"), 0);
    gl.uniform1i(uniform(compositeProgram, "u_windMap"), 1);
    gl.uniform3fv(uniform(compositeProgram, "u_color"), settings.color);
    for (const key of ["opacity", "shading", "shadow", "wind"]) gl.uniform1f(uniform(compositeProgram, "u_" + key), settings[key]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!reduced.matches && !once) raf = requestAnimationFrame(render);
  }

  function start() { if (raf) cancelAnimationFrame(raf); raf = 0; lastTime = 0; resize(); if (!reduced.matches) raf = requestAnimationFrame(render); }
  function pushStroke(clientX, clientY) {
    if (!visible || reduced.matches) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, 1 - (clientY - rect.top) / rect.height));
    if (strokes.length < 16) strokes.push([previous ? previous.x : x, previous ? previous.y : y, x, y]);
    previous = { x, y };
  }
  function onPointer(event) { pushStroke(event.clientX, event.clientY); }
  function onTouch(event) { if (event.touches?.length) pushStroke(event.touches[0].clientX, event.touches[0].clientY); }
  function leave() { previous = null; }
  function motionChanged() { previous = null; strokes.length = 0; if (raf) cancelAnimationFrame(raf); raf = 0; lastTime = 0; if (visible) start(); }
  function contextLost(event) { event.preventDefault(); if (raf) cancelAnimationFrame(raf); raf = 0; visible = false; fallback(); }

  heroElement.addEventListener("pointermove", onPointer, { passive: true });
  heroElement.addEventListener("touchmove", onTouch, { passive: true });
  heroElement.addEventListener("pointerleave", leave);
  heroElement.addEventListener("touchend", leave, { passive: true });
  canvas.addEventListener("webglcontextlost", contextLost);
  reduced.addEventListener("change", motionChanged);
  resizeObserver = new ResizeObserver(resize); resizeObserver.observe(canvas);
  observer = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible) start();
    else { if (raf) cancelAnimationFrame(raf); raf = 0; lastTime = 0; previous = null; strokes.length = 0; }
  }, { threshold: 0 });
  observer.observe(heroElement);

  function destroy() {
    if (disposed) return; disposed = true; visible = false;
    if (raf) cancelAnimationFrame(raf);
    observer.disconnect(); resizeObserver.disconnect();
    heroElement.removeEventListener("pointermove", onPointer);
    heroElement.removeEventListener("touchmove", onTouch);
    heroElement.removeEventListener("pointerleave", leave);
    heroElement.removeEventListener("touchend", leave);
    canvas.removeEventListener("webglcontextlost", contextLost);
    reduced.removeEventListener("change", motionChanged);
    clearTargets(); programs.forEach(p => gl.deleteProgram(p)); heroElement._fogCleanup = null;
  }
  heroElement._fogCleanup = destroy;
  return { setOptions(options) { Object.assign(settings, options); resize(); }, resize, destroy };
}

const topoFog = initHeroFog(document.getElementById("topo"), {
  color: [0.92, 0.86, 0.98], opacity: 0.55, cover: 0.16, density: 2.4, speed: 0.55, wind: 0.65, windRadius: 320
});
const cartasFog = initHeroFog(document.getElementById("cartas"), {
  color: [0.80, 0.68, 0.94], opacity: 0.42, cover: 0.20, density: 2.5, speed: 0.45, wind: 0.70, windRadius: 340
});
const fogMobileQuery = window.matchMedia("(max-width: 767px)");
if (fogMobileQuery.matches) { topoFog?.setOptions({ quality: 0.6 }); cartasFog?.setOptions({ quality: 0.6 }); }
fogMobileQuery.addEventListener("change", () => {
  const q = fogMobileQuery.matches ? 0.6 : 1;
  topoFog?.setOptions({ quality: q });
  cartasFog?.setOptions({ quality: q });
});
