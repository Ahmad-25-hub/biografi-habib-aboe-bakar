import { gsap } from "@/lib/gsap";
import {
  backdropFrag,
  backdropVert,
  dustFrag,
  dustVert,
  figureFrag,
  figureVert,
  nodeFrag,
  nodeVert,
  spreadFrag,
  threadFrag,
  threadVert,
} from "./shaders";

/** Kekuatan tiap sumber cahaya (0–1). Dianimasikan GSAP, dibaca adegan setiap frame. */
export type HeroLight = {
  /** Kabut cahaya di belakang sosok dan debu di depannya. */
  back: number;
  /** Garis cahaya di tepi peci dan bahu. */
  rim: number;
  /** Cahaya utama di wajah. */
  key: number;
  /** Panjang benang cahaya yang sudah terurai. */
  threads: number;
  /** Kemajuan gulir keluar dari hero. */
  scroll: number;
};

type SceneOptions = {
  /** Panggung hero; kanvas disisipkan ke dalam `host`. */
  stage: HTMLElement;
  host: HTMLElement;
  /** Foto yang sudah ada di halaman: dipakai ulang sebagai tekstur, posisinya diikuti kanvas. */
  photo: HTMLImageElement;
  reliefUrl: string;
  light: HeroLight;
  /** `false` untuk "kurangi gerakan": satu gambar diam, tanpa loop dan tanpa kursor. */
  animate: boolean;
};

export type HeroScene = { destroy: () => void };

const STRANDS = 26;
const SEGMENTS = 168;
const NODES = 46;
const DUST = 48;
const BOKEH = 16;

/** Kabut latar sangat halus, jadi cukup dirender pada seperenam resolusi. */
const SMOKE_SCALE = 6;

/** Batas piksel per frame agar tetap ringan di layar besar dan GPU terintegrasi. */
const PIXEL_BUDGET = { desktop: 3_000_000, mobile: 1_500_000 };

/** Bilangan acak berbenih: susunan benang dan debu selalu sama di setiap kunjungan. */
function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Memulai kompilasi tanpa menunggu hasilnya; periksa dengan `whenLinked`. */
function buildProgram(gl: WebGL2RenderingContext, vertex: string, fragment: string) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("Shader hero gagal dibuat");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  const locations = new Map<string, WebGLUniformLocation | null>();
  return {
    program,
    at(name: string) {
      if (!locations.has(name)) locations.set(name, gl.getUniformLocation(program, name));
      return locations.get(name) ?? null;
    },
  };
}

/** Menunggu driver menyelesaikan kompilasi di latar belakang, tanpa menahan utas utama. */
async function whenLinked(gl: WebGL2RenderingContext, programs: WebGLProgram[]) {
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  if (parallel) {
    while (programs.some((program) => !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR))) {
      await new Promise((resolve) => setTimeout(resolve, 16));
    }
  }
  for (const program of programs) {
    if (gl.getProgramParameter(program, gl.LINK_STATUS)) continue;
    const log = (gl.getAttachedShaders(program) ?? []).map((s) => gl.getShaderInfoLog(s)).join("\n");
    throw new Error(`Shader hero gagal dikompilasi: ${log || gl.getProgramInfoLog(program)}`);
  }
}

/** Selesai setelah peramban sempat melukis satu frame (langsung, bila tab tidak terlihat). */
function afterPaint() {
  return new Promise<void>((resolve) => {
    if (document.hidden) resolve();
    else requestAnimationFrame(() => setTimeout(resolve));
  });
}

type Attribute = { data: Float32Array; size: number; perInstance?: boolean };

function buildMesh(gl: WebGL2RenderingContext, attributes: Attribute[]) {
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  attributes.forEach(({ data, size, perInstance }, index) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(index);
    gl.vertexAttribPointer(index, size, gl.FLOAT, false, 0, 0);
    if (perInstance) gl.vertexAttribDivisor(index, 1);
  });
  gl.bindVertexArray(null);
  return vao;
}

function buildTexture(gl: WebGL2RenderingContext, unit: number, image: HTMLImageElement, premultiply: boolean) {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, premultiply);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, premultiply ? gl.BROWSER_DEFAULT_WEBGL : gl.NONE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
}

function loadImage(url: string) {
  const image = new Image();
  image.src = url;
  return image.decode().then(() => image);
}

/**
 * Menyalakan adegan hero. Mengembalikan `null` bila perangkat tidak mendukung
 * WebGL2 (atau hanya lewat emulasi CPU); foto HTML di bawahnya tetap tampil.
 */
export async function createHeroScene(options: SceneOptions): Promise<HeroScene | null> {
  const { stage, host, photo, reliefUrl, light, animate } = options;

  // Menyalakan GPU untuk pertama kali bisa makan ratusan milidetik: halaman tampil dulu.
  await afterPaint();

  const canvas = document.createElement("canvas");
  canvas.className = "absolute inset-0 size-full";
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl) return null;

  const backdrop = buildProgram(gl, backdropVert, backdropFrag);
  const spread = buildProgram(gl, backdropVert, spreadFrag);
  const threads = buildProgram(gl, threadVert, threadFrag);
  const nodes = buildProgram(gl, nodeVert, nodeFrag);
  const figure = buildProgram(gl, figureVert, figureFrag);
  const dust = buildProgram(gl, dustVert, dustFrag);

  const programs = [backdrop, spread, threads, nodes, figure, dust].map((built) => built.program);
  const [relief] = await Promise.all([loadImage(reliefUrl), photo.decode(), whenLinked(gl, programs)]);

  buildTexture(gl, 0, photo, true);
  buildTexture(gl, 1, relief, false);

  const smoke = { texture: gl.createTexture(), buffer: gl.createFramebuffer(), width: 1, height: 1 };
  gl.activeTexture(gl.TEXTURE2);
  gl.bindTexture(gl.TEXTURE_2D, smoke.texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  /* ----------------------------- geometri ----------------------------- */
  const random = seeded(1964);
  const along = new Float32Array((SEGMENTS + 1) * 4);
  for (let i = 0; i <= SEGMENTS; i++) along.set([i / SEGMENTS, -1, i / SEGMENTS, 1], i * 4);

  const strands = Array.from({ length: STRANDS }, (_, i) => [
    (i / STRANDS) * Math.PI * 2 + random() * 0.35,
    0.25 + 0.75 * random(),
    random(),
    random(),
  ]);
  const nodeStrand: number[] = [];
  const nodeLook: number[] = [];
  for (let i = 0; i < NODES; i++) {
    nodeStrand.push(...strands[Math.floor(random() * STRANDS)]);
    nodeLook.push(random(), 0.002 + 0.006 * random(), 7 + 11 * random() ** 2);
  }
  const spots: number[] = [];
  const looks: number[] = [];
  for (let i = 0; i < DUST + BOKEH; i++) {
    // Debu halus tersebar rata; bokeh besar yang lembut berkumpul di sisi kanan.
    const bokeh = i >= DUST;
    const depth = bokeh ? 0.45 + 0.55 * random() : random() * 0.7;
    const x = bokeh ? 1.04 - 0.46 * random() ** 1.6 : random();
    const y = random();
    spots.push(x, y, depth, bokeh ? 14 + 46 * random() ** 1.8 : 1.8 + 3.4 * random());
    looks.push(bokeh ? 0.035 + 0.075 * random() : 0.18 + 0.5 * random(), bokeh || x > 0.5 ? 0.75 + 0.25 * random() : random() * 0.6, random());
  }

  const threadMesh = buildMesh(gl, [
    { data: along, size: 2 },
    { data: new Float32Array(strands.flat()), size: 4, perInstance: true },
  ]);
  const nodeMesh = buildMesh(gl, [
    { data: new Float32Array(nodeStrand), size: 4 },
    { data: new Float32Array(nodeLook), size: 3 },
  ]);
  const figureMesh = buildMesh(gl, [{ data: new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), size: 2 }]);
  const dustMesh = buildMesh(gl, [
    { data: new Float32Array(spots), size: 4 },
    { data: new Float32Array(looks), size: 3 },
  ]);
  const emptyMesh = gl.createVertexArray();

  /* -------------------------- ukuran & kursor -------------------------- */
  const box = { width: 1, height: 1, dpr: 1, fig: [0, 0, 1, 1] };
  let quality = 1;

  const measure = () => {
    box.width = stage.clientWidth;
    box.height = stage.clientHeight;
    // offset* mengabaikan transform, jadi tidak terganggu animasi pada fotonya.
    const frame = photo.offsetParent instanceof HTMLElement && photo.offsetParent !== stage ? photo.offsetParent : null;
    box.fig = [
      photo.offsetLeft + (frame?.offsetLeft ?? 0),
      photo.offsetTop + (frame?.offsetTop ?? 0),
      photo.offsetWidth,
      photo.offsetHeight,
    ];
    const budget = box.width < 768 ? PIXEL_BUDGET.mobile : PIXEL_BUDGET.desktop;
    box.dpr = Math.min(window.devicePixelRatio || 1, Math.sqrt(budget / (box.width * box.height))) * quality;
    canvas.width = Math.max(1, Math.round(box.width * box.dpr));
    canvas.height = Math.max(1, Math.round(box.height * box.dpr));

    // 10 bit per kanal: gradasi gelap tetap mulus setelah dibentangkan.
    smoke.width = Math.ceil(canvas.width / SMOKE_SCALE);
    smoke.height = Math.ceil(canvas.height / SMOKE_SCALE);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, smoke.texture);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGB10_A2,
      smoke.width,
      smoke.height,
      0,
      gl.RGBA,
      gl.UNSIGNED_INT_2_10_10_10_REV,
      null,
    );
    gl.bindFramebuffer(gl.FRAMEBUFFER, smoke.buffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, smoke.texture, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  };

  // Posisi awal cahaya: kiri atas, searah pandangan beliau.
  const rest = { x: -0.45, y: -0.25 };
  const pointer = { ...rest };
  const target = { x: 0, y: 0 };
  const cursor = { x: 0, y: 0, active: false, lantern: 0 };
  const onMove = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    const area = stage.getBoundingClientRect();
    const x = event.clientX - area.left;
    const y = event.clientY - area.top;
    if (!cursor.active && cursor.lantern < 0.02) {
      cursor.x = x;
      cursor.y = y;
    }
    cursor.active = y >= 0 && y <= area.height;
    target.x = x;
    target.y = y;
  };
  const onLeave = () => {
    cursor.active = false;
  };

  /* ------------------------------- gambar ------------------------------- */
  let clock = 0;

  const activate = ({ program, at }: ReturnType<typeof buildProgram>) => {
    gl.useProgram(program);
    gl.uniform2f(at("u_view"), box.width, box.height);
    gl.uniform4f(at("u_fig"), box.fig[0], box.fig[1], box.fig[2], box.fig[3]);
    gl.uniform2f(at("u_pointer"), pointer.x, pointer.y);
    gl.uniform1f(at("u_time"), clock);
    gl.uniform1f(at("u_scroll"), light.scroll);
    return at;
  };

  const drawDust = (first: number, count: number) => {
    const at = activate(dust);
    gl.uniform1f(at("u_back"), light.back);
    gl.uniform1f(at("u_dpr"), box.dpr);
    gl.bindVertexArray(dustMesh);
    gl.drawArrays(gl.POINTS, first, count);
  };

  const draw = () => {
    gl.disable(gl.BLEND);
    gl.bindVertexArray(emptyMesh);
    gl.bindFramebuffer(gl.FRAMEBUFFER, smoke.buffer);
    gl.viewport(0, 0, smoke.width, smoke.height);
    let at = activate(backdrop);
    gl.uniform1f(at("u_back"), light.back);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    at = activate(spread);
    gl.uniform1i(at("u_smoke"), 2);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    drawDust(0, DUST);
    if (light.threads > 0) {
      at = activate(threads);
      gl.uniform1f(at("u_threads"), light.threads);
      gl.bindVertexArray(threadMesh);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEGMENTS + 1) * 2, STRANDS);

      at = activate(nodes);
      gl.uniform1f(at("u_threads"), light.threads);
      gl.uniform1f(at("u_dpr"), box.dpr);
      gl.bindVertexArray(nodeMesh);
      gl.drawArrays(gl.POINTS, 0, NODES);
    }

    if (light.rim > 0 || light.key > 0) {
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      const [x, y, w, h] = box.fig;
      at = activate(figure);
      gl.uniform1i(at("u_photo"), 0);
      gl.uniform1i(at("u_relief"), 1);
      // Satu piksel layar. Bukan naturalWidth: pada srcset nilainya bukan piksel berkas.
      gl.uniform2f(at("u_texel"), 1 / w, 1 / h);
      gl.uniform1f(at("u_key"), light.key);
      gl.uniform1f(at("u_rim"), light.rim);
      gl.uniform3f(at("u_lantern"), ((cursor.x - x) / w) * (w / h), -(cursor.y - y) / h, cursor.lantern);
      gl.bindVertexArray(figureMesh);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    gl.blendFunc(gl.ONE, gl.ONE);
    drawDust(DUST, BOKEH);
    gl.bindVertexArray(null);
  };

  /* -------------------------------- loop -------------------------------- */
  let frames = 0;
  let slow = 0;

  const tick = (_time: number, delta: number) => {
    const dt = Math.min(delta, 100) / 1000;
    clock += dt;

    // Tanpa kursor (atau di layar sentuh), cahaya mengembara perlahan di sekitar posisi awal.
    const goal = cursor.active
      ? { x: (target.x / box.width) * 2 - 1, y: (target.y / box.height) * 2 - 1 }
      : { x: rest.x + 0.34 * Math.sin(clock * 0.23), y: rest.y + 0.22 * Math.sin(clock * 0.31 + 1) };
    const ease = 1 - Math.exp(-dt * 3);
    pointer.x += (goal.x - pointer.x) * ease;
    pointer.y += (goal.y - pointer.y) * ease;
    const follow = 1 - Math.exp(-dt * 7);
    cursor.x += (target.x - cursor.x) * follow;
    cursor.y += (target.y - cursor.y) * follow;
    cursor.lantern += ((cursor.active ? 1 : 0) - cursor.lantern) * ease;

    draw();

    // Bila separuh frame tersendat, turunkan resolusi kanvas sedikit demi sedikit.
    if (delta < 250) {
      frames++;
      if (delta > 25) slow++;
    }
    if (frames >= 80) {
      if (slow > 40 && quality > 0.55) {
        quality *= 0.8;
        measure();
        draw();
      }
      frames = slow = 0;
    }
  };

  let running = false;
  const setRunning = (next: boolean) => {
    if (next === running) return;
    running = next;
    if (next) gsap.ticker.add(tick);
    else gsap.ticker.remove(tick);
  };

  const resize = new ResizeObserver(() => {
    measure();
    draw();
  });
  // Hanya digambar selama hero terlihat.
  const visibility = new IntersectionObserver((entries) => setRunning(entries[entries.length - 1].isIntersecting));

  const destroy = () => {
    setRunning(false);
    resize.disconnect();
    visibility.disconnect();
    window.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    canvas.remove();
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };

  // Bila GPU melepas konteks, kanvas disingkirkan dan foto HTML kembali terlihat.
  canvas.addEventListener("webglcontextlost", destroy, { once: true });

  measure();
  draw();
  host.append(canvas);
  resize.observe(stage);
  if (animate) {
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    visibility.observe(stage);
  }

  return { destroy };
}
