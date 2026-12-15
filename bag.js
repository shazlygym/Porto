import * as T from "./assets/three.js";

const host = document.querySelector(".model");
const canvas = host.querySelector("canvas");
const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
const scene = new T.Scene();
const camera = new T.PerspectiveCamera(31, 1, 0.1, 50);
camera.position.z = 10;
const bag = new T.Group();
scene.add(bag);

// Studio light strips reflected in lacquer and polished chrome.
const vertexShader = `
varying vec3 N, V, P;
void main(){
  vec4 pos = modelViewMatrix * vec4(position, 1.);
  N = normalMatrix * normal;
  V = -pos.xyz;
  P = position;
  gl_Position = projectionMatrix * pos;
}`;
function surface(type) {
  return new T.ShaderMaterial({
    side: T.DoubleSide,
    vertexShader,
    defines: { [type]: 1 },
    fragmentShader: `
    varying vec3 N,V,P;
    float band(float a, float width, float blur){
      return 1.-smoothstep(width, width+blur, abs(a));
    }
    void main(){
      vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
      vec3 v=normalize(V);
      vec3 r=reflect(-v,n);
      float f=pow(1.-abs(dot(n,v)),3.);
      float sky=smoothstep(.0,.6,r.y);
      float line=band(r.y-.26+.18*r.x,.035,.09);
      float box=band(r.x+.64,.075,.07)*smoothstep(-.7,.7,r.y);
      float lights=box+band(r.x-.73,.045,.055)+band(r.y-.85,.1,.08);
      float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
      #ifdef CHROME
        float c=.08+.85*sky+.78*line+lights+.4*band(r.y+.45,.16,.32)+f;
        vec3 color=vec3(c*.96,c*.97,c)+vec3(.54,.02,.07)*smoothstep(.3,.95,-r.y);
      #elif defined(LEATHER)
        vec3 color=vec3(.05+.18*sky+.32*lights+.32*f+grain*.045)+vec3(.19,.0,.025)*max(0.,-n.y);
      #else
        float light=clamp(.34+.54*dot(n,normalize(vec3(-.4,.85,.45)))+.16*P.y-.19*P.x,0.,1.);
        vec3 color=mix(vec3(.21,.003,.033),vec3(1.,.043,.18),light);
        color+=vec3(.25,.02,.05)*band(P.x+P.y*.42+.58,.08,.94);
        color+=vec3(.22,.025,.04)*sky+.015*grain;
        color+=vec3(1.,.64,.65)*(.48*lights+.06*line+f*.7);
        color+=vec3(.23,.035,.06)*band(r.y+.50,.04,.25);
        if(!gl_FrontFacing) color*=.43;
      #endif
      gl_FragColor=vec4(color,1.);
    }`,
  });
}
const red = surface("RUBY"),
  silver = surface("CHROME"),
  black = surface("LEATHER");
function add(geo, mat, x, y, z, parent = bag) {
  const obj = new T.Mesh(geo, mat);
  obj.position.set(x, y, z);
  parent.add(obj);
  return obj;
}

// A tapered shell with a recessed opening and folded side gussets.
function shell(width, height, depth, radius, material, y) {
  const geo = new T.RoundedBoxGeometry(width, height, depth, 14, radius);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = p.getZ(i),
      t = p.getY(i) / height + 0.5;
    const fold = Math.max(0, 1 - (Math.abs(z) * 2) / depth);
    p.setX(i, x * (1 - 0.063 * t) - Math.sign(x) * 0.13 * t * t * fold);
    p.setZ(i, z * (1 - 0.19 * t + 0.022 * Math.cos(x * 3.7) * t));
  }
  geo.computeVertexNormals();
  return add(geo, material, 0, y, 0);
}
shell(3.13, 2.62, 1.12, 0.115, red, -0.53);
shell(2.83, 0.043, 0.82, 0.021, black, 0.773);
const point = (...xyz) => new T.Vector3(...xyz);
for (const s of [-1, 1]) {
  const path = new T.CatmullRomCurve3([
    point(-0.79, 0.51, 0.48 * s),
    point(-0.79, 0.65, 0.59 * s),
    point(-0.77, 1.13, 0.55 * s),
    point(-0.63, 1.7, 0.5 * s),
    point(-0.36, 1.99, 0.46 * s),
    point(0, 2.08, 0.44 * s),
    point(0.36, 1.99, 0.46 * s),
    point(0.63, 1.7, 0.5 * s),
    point(0.77, 1.13, 0.55 * s),
    point(0.79, 0.65, 0.59 * s),
    point(0.79, 0.51, 0.48 * s),
  ]);
  add(new T.TubeGeometry(path, 100, 0.061, 20), black, 0, 0, 0);
  for (const x of [-0.79, 0.79]) {
    add(new T.TorusGeometry(0.092, 0.027, 16, 48), silver, x, 0.51, 0.46 * s);
    add(new T.SphereGeometry(0.08, 32, 16), black, x, 0.51, 0.459 * s);
    add(
      new T.TubeGeometry(
        new T.CatmullRomCurve3([
          point(x, 0.63, 0.588 * s),
          point(x, 0.7, 0.59 * s),
          point(x, 0.76, 0.586 * s),
        ]),
        8,
        0.067,
        24,
      ),
      silver,
      0,
      0,
      0,
    );
  }
}

// Raised, bevelled initials on the front.
const logo = new T.Group();
bag.add(logo);
for (const points of [
  [
    [0, 0],
    [0.44, 0.94],
    [0.62, 0.94],
    [0.89, 0.36],
    [0.78, 0.12],
    [0.53, 0.65],
    [0.22, 0],
  ],
  [
    [0.81, 0],
    [1.25, 0.94],
    [1.43, 0.94],
    [1.87, 0],
    [1.65, 0],
    [1.34, 0.65],
    [1.03, 0],
  ],
]) {
  const shape = new T.Shape();
  points.forEach(([x, y], j) =>
    shape[j ? "lineTo" : "moveTo"](x - 0.935, y - 0.47),
  );
  shape.closePath();
  add(
    new T.ExtrudeGeometry(shape, {
      depth: 0.025,
      bevelThickness: 0.015,
      bevelSize: 0.009,
      bevelSegments: 4,
    }),
    silver,
    0,
    0,
    0,
    logo,
  );
}
logo.scale.setScalar(0.69);
logo.position.set(0, -0.59, 0.528);
logo.rotation.x = -0.042;

// A hanging retail tag pivots independently when the bag turns.
const tag = new T.Group();
tag.position.set(0.8, 0.62, 0.68);
bag.add(tag);
add(new T.TorusGeometry(0.116, 0.014, 12, 40), silver, 0, -0.045, 0, tag);
const paper = document.createElement("canvas");
paper.width = 256;
paper.height = 460;
const ctx = paper.getContext("2d");
ctx.fillStyle = "#171418";
ctx.fillRect(0, 0, 256, 460);
ctx.fillStyle = "white";
ctx.textAlign = "center";
ctx.font = "bold 32px Arial";
ctx.fillText("A T E F", 128, 172);
for (let i = 30; i < 223; i += 8) ctx.fillRect(i, 282, 2 + (i % 7) * 0.8, 101);
ctx.font = "20px monospace";
ctx.fillText("C A I R O   0 1", 128, 416);
const map = new T.CanvasTexture(paper);
map.colorSpace = T.SRGBColorSpace;
add(
  new T.RoundedBoxGeometry(0.47, 0.84, 0.036, 3, 0.022),
  black,
  0,
  -0.51,
  0,
  tag,
);
add(
  new T.PlaneGeometry(0.457, 0.82),
  new T.MeshBasicMaterial({ map }),
  0,
  -0.51,
  0.02,
  tag,
);
add(new T.TorusGeometry(0.043, 0.012, 10, 32), silver, 0, -0.151, 0.027, tag);

// Four-point stars with curved, reflective faces.
function star(x, y, size) {
  const geo = new T.SphereGeometry(1, 80, 50);
  geo.rotateX(Math.PI / 2);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    p.setXYZ(i, x ** 3 + 0.1 * x, y ** 3 + 0.1 * y, 0.32 * z);
  }
  geo.computeVertexNormals();
  const obj = add(geo, silver, x, y, 0, scene);
  obj.scale.setScalar(size);
  return obj;
}
const stars = [
  star(-1.97, 1.09, 0.31),
  star(1.58, 1.61, 0.17),
  star(2.3, -0.48, 0.265),
];
let phase = 0,
  spin = 0,
  angle = 0,
  px = 0,
  py = 0,
  dx = 0,
  dy = 0,
  start = null,
  visible = true,
  last = 0,
  frame;
const paused = () => document.documentElement.classList.contains("paused");
function render(now) {
  frame = 0;
  const dt = Math.min((now - last) / 1000, 0.06);
  last = now;
  if (!paused()) phase += dt;
  const k = paused() ? 1 : 1 - Math.exp(-8 * dt);
  angle += (spin - angle) * k;
  dx += (px - dx) * k;
  dy += (py - dy) * k;
  bag.rotation.order = "ZXY";
  bag.rotation.set(
    0.17 + dy * 0.12 + 0.043 * Math.sin(phase),
    -0.51 + angle + dx * 0.25 + 0.105 * Math.sin(phase * 0.88),
    0.215 + 0.037 * Math.cos(phase * 0.9),
  );
  bag.position.y = -0.09 + 0.085 * Math.sin(phase * 1.45);
  tag.rotation.z =
    0.29 +
    0.1 * Math.sin(phase * 1.75) +
    Math.max(-0.28, Math.min(0.28, (spin - angle) * 0.25));
  stars.forEach((obj, i) => {
    obj.rotation.set(
      0.18 * Math.sin(phase + i),
      0.38 * Math.cos(phase + i) + dx * 0.4,
      0.33 * Math.sin(phase * 0.7 + i * 3) + i * 0.17,
    );
    obj.position.z = Math.cos(phase + i) * 0.28;
  });
  renderer.render(scene, camera);
  if (visible && !paused()) request();
}
function request() {
  if (!frame) frame = requestAnimationFrame(render);
}
new ResizeObserver(() => {
  const size = Math.min(
    1250,
    Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 1.7)),
  );
  renderer.setSize(size, size, false);
  request();
}).observe(host);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  if (visible) request();
}).observe(host);
window.addEventListener("motionchange", () => {
  px = py = 0;
  request();
});
window.addEventListener("pointermove", (e) => {
  if (!visible || paused() || e.pointerType === "touch") return;
  px = (e.clientX / innerWidth) * 2 - 1;
  py = (e.clientY / innerHeight) * 2 - 1;
});
host.addEventListener("pointerdown", (e) => {
  if (!e.isPrimary) return;
  host.setPointerCapture(e.pointerId);
  start = { x: e.clientX, angle: spin };
});
host.addEventListener("pointermove", (e) => {
  if (!start || !e.isPrimary) return;
  spin = start.angle + ((e.clientX - start.x) * 6) / host.clientWidth;
  request();
});
host.addEventListener("lostpointercapture", () => {
  start = null;
});
host.addEventListener("keydown", (e) => {
  if (!["ArrowLeft", "ArrowRight", "Home"].includes(e.key)) return;
  e.preventDefault();
  spin = e.key === "Home" ? 0 : spin + (e.key === "ArrowRight" ? 0.4 : -0.4);
  request();
});
requestAnimationFrame(() => {
  if (frame) cancelAnimationFrame(frame);
  render(performance.now());
  host.classList.add("ready");
  host.tabIndex = 0;
});
