/**
 * Shader untuk adegan hero. Semua posisi dihitung dalam piksel CSS relatif
 * terhadap panggung, sehingga adegan selalu menempel pada tata letak HTML.
 */

const HEAD = /* glsl */ `#version 300 es
precision highp float;
uniform vec2 u_view;     // ukuran panggung
uniform vec4 u_fig;      // kotak sosok: x, y, lebar, tinggi
uniform vec2 u_pointer;  // arah cahaya, -1..1
uniform float u_time;
uniform float u_scroll;  // 0 = hero utuh, 1 = kamera sudah masuk ke benang
`;

/** Kamera: bergeser halus mengikuti kursor, lalu mendekat ke batik saat digulir. */
const CAMERA = /* glsl */ `
vec2 camera(vec2 p, float depth) {
  vec2 focus = u_fig.xy + u_fig.zw * vec2(.5, .62);
  float zoom = 1. + u_scroll * u_scroll * (.4 + .9 * depth);
  return focus + (p - focus) * zoom - u_pointer * vec2(10., 6.) * depth;
}
vec4 toClip(vec2 p) {
  return vec4(p.x / u_view.x * 2. - 1., 1. - p.y / u_view.y * 2., 0., 1.);
}
`;

const COLOR = /* glsl */ `
const vec3 INK   = vec3(.00099, .00080, .00080);  // --color-ink
const vec3 NIGHT = vec3(.00293, .00259, .00226);  // --color-night
const vec3 PALE  = vec3(.0260, .0245, .0234);
const vec3 EMBER = vec3(1.700, .1750, .0030);
vec3 toScreen(vec3 c) { return pow(c / (1. + c * .18), vec3(1. / 2.2)); }
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
`;

/* ------------------------------------------------------------------ */
/*  1. Kabut cahaya: putih redup di kiri, oranye di kanan               */
/*     Dirender kecil ke tekstur, lalu dibentangkan ke seluruh layar.   */
/* ------------------------------------------------------------------ */

export const backdropVert = /* glsl */ `${HEAD}
out vec2 v_px;
void main() {
  vec2 c = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  v_px = vec2(c.x, 1. - c.y) * u_view;
  gl_Position = vec4(c * 2. - 1., 0., 1.);
}`;

export const backdropFrag = /* glsl */ `${HEAD}${COLOR}
in vec2 v_px;
out vec4 o;
uniform float u_back;

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float s = 0., a = .5;
  // Setiap lapis diputar agar kisi derau tidak terbaca sebagai garis tegak.
  for (int i = 0; i < 4; i++) { s += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 17.; a *= .5; }
  return s;
}
float pool(vec2 q, vec2 at, vec2 size) { vec2 d = (q - at) / size; return exp(-dot(d, d)); }

void main() {
  vec2 unit = vec2(min(u_view.x, u_fig.z), u_fig.w);
  vec2 q = (v_px - (u_fig.xy + u_fig.zw * vec2(.5, .33))) / unit;
  vec2 drift = vec2(u_time * .016, -u_time * .022) + u_pointer * .04;
  float smoke = fbm(q * 2.1 + drift + 1.1 * fbm(q * 1.7 - drift * .6));
  float haze = .10 + 2.5 * smoke * smoke * smoke + .35 * smoke;

  vec3 c = INK;
  c += PALE * haze * pool(q, vec2(-.30 + .03 * u_pointer.x, .04), vec2(.34, .40)) * (1. - .30 * u_pointer.x) * u_back;
  // Sumber cahaya ada tepat di balik kepala: inti yang rapat, lalu pijar yang melebar.
  vec2 lamp = vec2(.15 + .05 * u_pointer.x, .02 + .04 * u_pointer.y);
  c += EMBER * (.60 * pool(q, lamp, vec2(.145, .22)) * (.35 + .85 * haze) + .24 * haze * pool(q, lamp + vec2(.09, 0), vec2(.28, .36)))
     * (1. + .18 * u_pointer.x) * u_back;
  vec2 rimless = v_px / u_view - .5;
  c *= 1. - .62 * smoothstep(.22, .72, length(rimless * vec2(1., .86)));
  c = mix(c, NIGHT, smoothstep(.45, 1., u_scroll));
  o = vec4(toScreen(c), 1.);
}`;

export const spreadFrag = /* glsl */ `${HEAD}${COLOR}
in vec2 v_px;
out vec4 o;
uniform sampler2D u_smoke;
void main() {
  vec3 c = texture(u_smoke, vec2(v_px.x / u_view.x, 1. - v_px.y / u_view.y)).rgb;
  // Derau setengah tingkat warna supaya gradasi gelap tidak bergaris.
  o = vec4(c + (hash(gl_FragCoord.xy + fract(u_time) * 61.) - .5) / 200., 1.);
}`;

/* ------------------------------------------------------------------ */
/*  2. Benang cahaya: seikat helai yang terpilin di balik sosok         */
/* ------------------------------------------------------------------ */

const THREAD = /* glsl */ `
// s: fase pilinan, jarak dari poros, nada warna, kecepatan
vec3 thread(float t, vec4 s) {
  float k = t - .47;
  // Membuka ke kedua ujung tanpa patahan di tengah, dan ikut terurai saat kamera masuk.
  float open = .030 + .95 * k * k + .07 * (sqrt(k * k + .005) - .07) + .10 * u_scroll * u_scroll;
  float a = s.x + t * 5.2 + u_time * (.05 + .07 * s.w);
  float r = u_fig.w * open * (.45 + .75 * s.y);
  float axis = .565 + .045 * sin(t * 5.4 + .9 + u_time * .06)
             - .36 * smoothstep(.50, 1.10, t) + .13 * smoothstep(.46, -.05, t);
  return vec3(
    mix(-.08, 1.08, t) * u_view.x + cos(a) * r * .30,
    u_fig.y + u_fig.w * axis + sin(a) * r,
    cos(a)
  );
}
vec2 threadPx(float t, vec4 s, out float depth) {
  vec3 p = thread(t, s);
  depth = .55 + .45 * p.z;
  return camera(p.xy, .35 + .85 * depth);
}
// Terang di dekat kursor, redup di ujung layar.
float threadLight(vec2 px, float depth) {
  vec2 n = px / u_view;
  vec2 c = vec2(.5 + .5 * u_pointer.x, .5 + .5 * u_pointer.y);
  vec2 d = (n - c) * vec2(1.5, 1.2);
  float ends = smoothstep(-.02, .12, n.x) * smoothstep(1.02, .88, n.x);
  return (.22 + .78 * depth * depth) * (.50 + .95 * exp(-dot(d, d) * 5.)) * ends;
}
// Dari putih di kiri ke oranye di kanan (warna layar, bukan linear).
const vec3 CHALK = vec3(.82, .80, .77);
const vec3 FLAME = vec3(1., .36, .05);
vec3 threadTint(float x, float tone) { return mix(CHALK, FLAME, smoothstep(.10, .62, x + (tone - .5) * .34)); }
`;

export const threadVert = /* glsl */ `${HEAD}${CAMERA}${THREAD}
layout(location = 0) in vec2 a_along;  // t, sisi
layout(location = 1) in vec4 a_seed;   // per helai
uniform float u_threads;
out float v_side;
out vec3 v_light;
const float HALF = 3.2;
void main() {
  float depth, d2;
  vec2 p = threadPx(a_along.x, a_seed, depth);
  vec2 q = threadPx(a_along.x + .004, a_seed, d2);
  vec2 dir = normalize(q - p + 1e-4);
  v_side = a_along.y;
  // Saat pembuka, helai "ditarik" dari kiri ke kanan.
  float drawn = smoothstep(0., .16, u_threads * 1.16 - a_along.x);
  float away = 1. + u_scroll * 1.25;
  v_light = threadTint(p.x / u_view.x, a_seed.z) * threadLight(p, depth) * drawn * away;
  gl_Position = toClip(p + vec2(-dir.y, dir.x) * a_along.y * HALF * (1. + u_scroll));
}`;

export const threadFrag = /* glsl */ `${HEAD}
in float v_side;
in vec3 v_light;
out vec4 o;
void main() {
  float d = v_side * 3.2;
  o = vec4(v_light * (.62 * exp(-d * d * 2.4) + .07 * exp(-d * d * .34)), 0.);
}`;

/* Titik cahaya kecil yang menyusuri helai. */
export const nodeVert = /* glsl */ `${HEAD}${CAMERA}${THREAD}
layout(location = 0) in vec4 a_seed;
layout(location = 1) in vec3 a_node;   // posisi awal, laju, ukuran
uniform float u_threads;
uniform float u_dpr;
out vec3 v_light;
void main() {
  float t = fract(a_node.x + u_time * a_node.y), depth;
  vec2 p = threadPx(t, a_seed, depth);
  float drawn = smoothstep(0., .1, u_threads * 1.1 - t);
  float twinkle = .65 + .35 * sin(u_time * (1. + a_node.y * 60.) + a_node.x * 40.);
  v_light = mix(threadTint(p.x / u_view.x, a_seed.z), vec3(1., .92, .86), .45)
          * threadLight(p, depth) * twinkle * drawn * (1. + .5 * u_scroll) * 1.35;
  gl_PointSize = a_node.z * (.5 + depth) * u_dpr * (1. + u_scroll * 1.6);
  gl_Position = toClip(p);
}`;

export const nodeFrag = /* glsl */ `${HEAD}
in vec3 v_light;
out vec4 o;
void main() {
  float d = length(gl_PointCoord - .5) * 2.;
  o = vec4(v_light * (smoothstep(.30, .12, d) + .34 * exp(-d * d * 7.) * smoothstep(1., .7, d)), 0.);
}`;

/* ------------------------------------------------------------------ */
/*  3. Sosok: foto yang sama, cahayanya yang bergerak                   */
/* ------------------------------------------------------------------ */

export const figureVert = /* glsl */ `${HEAD}${CAMERA}
layout(location = 0) in vec2 a_corner;
out vec2 v_uv;
void main() {
  v_uv = a_corner;
  gl_Position = toClip(camera(u_fig.xy + a_corner * u_fig.zw, 1.));
}`;

export const figureFrag = /* glsl */ `${HEAD}${COLOR}
in vec2 v_uv;
out vec4 o;
uniform sampler2D u_photo;
uniform sampler2D u_relief;
uniform vec2 u_texel;
uniform vec3 u_lantern;  // letak kursor pada sosok + kekuatannya
uniform float u_key;
uniform float u_rim;

const vec3 LUMA = vec3(.2126, .7152, .0722);
const float ASPECT = 1440. / 1300.;

float lightness(vec2 uv) { return dot(texture(u_photo, uv, -.5).rgb, LUMA); }

void main() {
  vec4 photo = texture(u_photo, v_uv, -.6);
  if (photo.a < .004) discard;
  vec3 albedo = pow(photo.rgb / photo.a, vec3(2.2));
  vec3 relief = texture(u_relief, v_uv).rgb;
  float cloth = relief.b;

  vec3 n;
  n.xy = relief.rg * 2. - 1.;
  // Garis malam pada batik sedikit menonjol: cahaya menangkap tepinya.
  vec2 bump = vec2(lightness(v_uv + vec2(u_texel.x, 0)) - lightness(v_uv - vec2(u_texel.x, 0)),
                   lightness(v_uv - vec2(0, u_texel.y)) - lightness(v_uv + vec2(0, u_texel.y)));
  n.xy -= bump * mix(.18, .9, cloth);
  n.z = sqrt(max(.03, 1. - dot(n.xy, n.xy)));
  n = normalize(n);

  // Satuan ruang: tinggi sosok = 1, y ke atas.
  vec2 at = vec2(v_uv.x * ASPECT, -v_uv.y);
  vec2 face = vec2(.480, -.305);

  // Cahaya utama: lampu hangat dari arah pandang beliau.
  vec3 lampPos = vec3(face + vec2(-.52 + .34 * u_pointer.x, .24 - .20 * u_pointer.y), .56);
  vec3 toLamp = normalize(lampPos - vec3(at, 0.));
  float wrap = pow(clamp((dot(n, toLamp) + .20) / 1.20, 0., 1.), 1.7);
  vec2 off = (at - face - vec2(-.03 + .07 * u_pointer.x, .02 - .05 * u_pointer.y)) / vec2(.40, .36);
  float pool = exp(-dot(off, off));
  vec3 lamp = vec3(1., .925, .800) * wrap * pool * 1.46;

  // Isian putih yang sangat tipis supaya sisi gelap tetap berbentuk.
  vec3 fill = vec3(.47, .455, .44) * (.055 + .05 * max(n.y, 0.)) + vec3(.05) * pool;
  vec3 c = albedo * (lamp * u_key + fill * mix(.45, 1., u_key) * max(u_rim, u_key));

  // Cahaya tepi dari belakang: oranye di kanan, putih di kiri.
  float graze = pow(1. - n.z, 2.1);
  vec2 side = normalize(n.xy + 1e-4);
  float right = max(dot(side, vec2(.924, .383)), 0.);
  float left = max(dot(side, vec2(-.940, .342)), 0.);
  vec3 rim = vec3(1.2, .33, .05) * right * right * (1.25 + .55 * u_pointer.x)
           + vec3(.80, .76, .72) * left * left * (.72 - .34 * u_pointer.x);
  c += rim * graze * (.012 + albedo * 1.15) * u_rim * mix(1., .55, cloth);

  // Garis tipis di siluet: tepi yang berbatasan langsung dengan sumber cahaya, hampir putih
  // supaya tetap terlihat di depan pijar oranye.
  // Paling kuat di dekat lampu di balik kepala, lalu memudar di sepanjang peci dan bahu.
  vec2 toBack = (v_uv - vec2(.665 + .02 * u_pointer.x, .285 + .05 * u_pointer.y)) / vec2(.20, .24);
  float close = exp(-dot(toBack, toBack));
  float hair = 1. - texture(u_photo, v_uv + vec2(.0017, -.0008)).a;
  float halo = 1. - texture(u_photo, v_uv + vec2(.0052, -.0022), 2.).a;
  float cool = 1. - texture(u_photo, v_uv + vec2(-.0024, -.0016)).a;
  c += (vec3(1.5, .80, .40) * (hair * hair * (.07 + 1.30 * close) + halo * halo * halo * .30 * close) * (1.1 + .5 * u_pointer.x)
      + vec3(.52, .49, .47) * cool * cool * .30 * (1. - .4 * u_pointer.x) * (1. - smoothstep(.2, .6, v_uv.y))) * u_rim;

  // Benang emas pada batik menyala saat tersapu cahaya.
  float gold = cloth * smoothstep(.07, .34, dot(albedo, LUMA)) * smoothstep(.30, .58, albedo.g / (albedo.r + .02))
             * smoothstep(.10, .45, (albedo.r - albedo.b) / (albedo.r + .02));
  float sweep = at.x * .82 - at.y * .57;
  float band = exp(-pow((sweep - mix(-.5, 3.2, fract(u_time * .045 + .18))) / .085, 2.));
  vec2 near = (at - u_lantern.xy) / .15;
  float lantern = exp(-dot(near, near)) * u_lantern.z;
  float glint = .55 + .45 * pow(max(dot(n, normalize(toLamp + vec3(0, 0, 1))), 0.), 10.);
  c += vec3(1., .46, .12) * gold * glint * (.09 + .60 * band + 1.2 * lantern) * u_key;
  c += albedo * lantern * .55 * u_key;

  // Badan tenggelam ke gelap, memberi tempat bagi nama di depannya.
  float depth = smoothstep(.50, .80, v_uv.y);
  c *= mix(1., .30, depth);

  // Saat kamera masuk, wajah meredup dan hanya benang yang tertinggal.
  float leave = smoothstep(.05, .75, u_scroll);
  vec2 heart = (v_uv - vec2(.5, .66)) / vec2(.34, .30);
  float shimmer = .30 + .70 * pow(.5 + .5 * sin(sweep * 11. - u_time * 1.1 + at.y * 5.), 2.);
  c = c * (1. - .88 * leave) + vec3(1., .30, .04) * gold * glint * shimmer * exp(-dot(heart, heart)) * leave * 1.5;

  float a = photo.a * (1. - smoothstep(.55, .96, u_scroll));
  o = vec4(toScreen(c) * a, a);
}`;

/* ------------------------------------------------------------------ */
/*  4. Debu halus di belakang sosok, bokeh besar di depan lensa         */
/* ------------------------------------------------------------------ */

export const dustVert = /* glsl */ `${HEAD}${CAMERA}
layout(location = 0) in vec4 a_spot;   // x, y, kedalaman, ukuran
layout(location = 1) in vec3 a_look;   // terang, nada warna, fase
uniform float u_back;
uniform float u_dpr;
out vec3 v_light;
out float v_soft;
void main() {
  vec2 p = a_spot.xy;
  p.y = fract(p.y - u_time * .006 * (.4 + a_spot.z));
  p.x += .012 * sin(u_time * .21 + a_look.z * 6.283);
  float edge = smoothstep(0., .12, p.y) * smoothstep(1., .86, p.y);
  float twinkle = .70 + .30 * sin(u_time * .7 + a_look.z * 25.);
  v_soft = smoothstep(6., 18., a_spot.w);
  v_light = mix(vec3(.82, .80, .78), vec3(1., .40, .08), a_look.y) * a_look.x * edge * twinkle * u_back
          * (1. - smoothstep(.55, 1., u_scroll));
  gl_PointSize = a_spot.w * u_dpr * (1. + u_scroll * a_spot.z);
  gl_Position = toClip(camera(p * u_view, .6 + 2.6 * a_spot.z));
}`;

export const dustFrag = /* glsl */ `${HEAD}
in vec3 v_light;
in float v_soft;
out vec4 o;
void main() {
  float d = length(gl_PointCoord - .5) * 2.;
  float grain = exp(-d * d * 4.5) * smoothstep(1., .6, d);
  float disc = smoothstep(1., .82, d) * (.62 + .38 * smoothstep(.45, .92, d));
  o = vec4(v_light * mix(grain, disc, v_soft), 0.);
}`;
