import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

function organicGeometry() {
  const geometry = new THREE.SphereGeometry(1, 56, 36);
  const position = geometry.attributes.position;
  const directions = [
    [0, 0, 1], [0.8, 0.35, 0.5], [-0.75, 0.4, 0.5],
    [0.1, 0.95, 0.2], [0.35, -0.85, 0.5], [-0.7, -0.55, 0.35],
    [0.7, 0.2, -0.7], [-0.6, 0.3, -0.75]
  ].map(v => new THREE.Vector3(...v).normalize());
  const point = new THREE.Vector3();
  for (let i = 0; i < position.count; i++) {
    point.fromBufferAttribute(position, i).normalize();
    const bulge = directions.reduce((sum, d) => sum + Math.exp((point.dot(d) - 1) * 10), 0);
    const r = 0.76 + 0.38 * bulge;
    position.setXYZ(i, point.x * r, point.y * r, point.z * r);
  }
  geometry.computeVertexNormals();
  return geometry;
}

export function startGlossScene(hero, { skipIntro = false } = {}) {
  const host = document.createElement('div');
  host.className = 'portfolio-gloss-scene';
  host.setAttribute('aria-hidden', 'true');
  const lightweight = window.matchMedia("(max-width: 760px), (pointer: coarse)").matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !lightweight, powerPreference: 'high-performance' });
  } catch (error) {
    throw error;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lightweight ? .8 : 1));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  host.appendChild(renderer.domElement);
  hero.prepend(host);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-5, 5, 3.5, -3.5, 0.1, 60);
  camera.position.set(0, 0, 15);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04, 0.1, 100, { size: 64 });
  scene.environment = environment.texture;
  room.dispose();
  pmrem.dispose();
  scene.add(new THREE.AmbientLight(0xffe9f2, 0.55));
  const key = new THREE.DirectionalLight(0xffe7d9, 2.5);
  key.position.set(-4, 6, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x87edff, 1.4);
  rim.position.set(4, -2, 3);
  scene.add(rim);

  const group = new THREE.Group();
  scene.add(group);
  const materials = [];
  const geometries = [];
  const material = options => {
    const m = new THREE.MeshPhysicalMaterial(options);
    materials.push(m);
    return m;
  };
  const make = (geometry, mat, position, rotation, scale) => {
    geometries.push(geometry);
    // Une forme arrondie sert de point de départ à la morphose.
    geometry.computeBoundingSphere();
    const radius = geometry.boundingSphere.radius * 0.52;
    const start = geometry.clone();
    const startPosition = start.attributes.position;
    const point = new THREE.Vector3();
    for (let i = 0; i < startPosition.count; i++) {
      point.fromBufferAttribute(startPosition, i).normalize().multiplyScalar(radius);
      startPosition.setXYZ(i, point.x, point.y, point.z);
    }
    start.computeVertexNormals();
    geometry.morphAttributes.position = [startPosition.clone()];
    geometry.morphAttributes.normal = [start.attributes.normal.clone()];
    start.dispose();
    const mesh = new THREE.Mesh(geometry, mat);
    mesh.morphTargetInfluences[0] = 1;
    mesh.position.set(...position);
    mesh.rotation.set(...rotation);
    if (scale) mesh.scale.set(...scale);
    group.add(mesh);
    return mesh;
  };
  const ruby = material({ color: 0xf13d58, metalness: 0.18, roughness: 0.19, clearcoat: 1, clearcoatRoughness: 0.1 });
  const chrome = material({ color: 0xe7dfe9, metalness: 0.97, roughness: 0.13, clearcoat: 1 });
  const mint = material({ color: 0x22c5c1, metalness: 0.32, roughness: 0.2, clearcoat: 1 });
  const glass = material({ color: 0xff866a, metalness: 0.28, roughness: 0.16, clearcoat: 1,
    iridescence: 0.7, iridescenceIOR: 1.4, iridescenceThicknessRange: [180, 420] });

  const blob = make(organicGeometry(), ruby, [1.95, 1.45, 0], [0.1, -0.3, 0.2], [1.28, 1.28, 1.28]);
  const ring = make(new THREE.TorusGeometry(1.25, 0.27, 20, 80), chrome,
    [-0.05, 2.25, -0.5], [0.58, -0.28, 0.4]);
  const knot = make(new THREE.TorusKnotGeometry(0.8, 0.24, 110, 16, 2, 3), mint,
    [-1.25, -1.85, 0.25], [0.35, 0.15, -0.45]);
  const tile = make(new RoundedBoxGeometry(2.25, 0.35, 1.5, 3, 0.23), glass,
    [1.8, -1.8, 0.3], [0.48, -0.28, -0.25]);
  const smallRing = make(new THREE.TorusGeometry(0.43, 0.12, 16, 48), chrome,
    [2.8, -0.25, -0.7], [0.5, 0.3, 0]);
  const objects = [blob, ring, knot, tile, smallRing];
  const bases = objects.map(o => ({ p: o.position.clone(), r: o.rotation.clone() }));

  const count = 40;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
    positions[i * 3 + 2] = -2 + Math.random() * 3;
  }
  const dustGeometry = new THREE.BufferGeometry();
  dustGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const dustMaterial = new THREE.PointsMaterial({ color: 0xffe7df, size: 0.027, transparent: true, opacity: 0.7, depthWrite: false });
  const dust = new THREE.Points(dustGeometry, dustMaterial);
  scene.add(dust);

  const pointer = new THREE.Vector2();
  const smooth = new THREE.Vector2();
  const zeroPointer = new THREE.Vector2();
  let bounds = hero.getBoundingClientRect();
  let boundsScrollY = window.scrollY;
  const updateBounds = () => { bounds = hero.getBoundingClientRect(); boundsScrollY = window.scrollY; };

  window.addEventListener('resize', updateBounds);
  const onPointer = e => {

    pointer.set(((e.clientX - bounds.left) / bounds.width - 0.5) * 2,
      -((e.clientY - (bounds.top + boundsScrollY - window.scrollY)) / bounds.height - 0.5) * 2);
  };
  const resetPointer = () => pointer.set(0, 0);
  hero.addEventListener('pointermove', onPointer);
  hero.addEventListener('pointerleave', resetPointer);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let visible = true, frame = 0, elapsed = skipIntro ? 1 : 0, last = 0, disposed = false;
  let morphsReleased = false;
  let revealFrame = 0, revealed = false;

  function draw(now) {
    frame = 0;
    if (disposed || !visible || document.hidden) return;
    if (last && now - last < (lightweight ? 50 : 40)) { frame = requestAnimationFrame(draw); return; }
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    if (!reduced.matches) elapsed += dt; else elapsed = 1;
    const t = elapsed * 1.3;
    smooth.lerp(reduced.matches ? zeroPointer : pointer, 0.055);
    objects.forEach((o, i) => {
      const b = bases[i];
      const progress = reduced.matches ? 1 : Math.min(1, Math.max(0, (elapsed - i * 0.025) / 0.38));
      const morph = (1 - progress) ** 3;
      if (o.morphTargetInfluences) o.morphTargetInfluences[0] = morph;
      o.position.y = b.p.y * (1 - morph * 0.24) + Math.sin(t * 0.8 + i * 1.3) * 0.16;
      o.position.x = b.p.x * (1 - morph * 0.24) + smooth.x * (0.1 + i * 0.025);
      o.rotation.x = b.r.x + Math.sin(t * 0.42 + i) * 0.14 + smooth.y * 0.14;
      o.rotation.y = b.r.y + Math.sin(t * 0.38 + i) * 0.25 + smooth.x * 0.24;
      o.rotation.z = b.r.z + Math.sin(t * 0.35 + i) * 0.1;
    });
    if (!morphsReleased && (elapsed > 0.55 || reduced.matches)) {
      morphsReleased = true;
      for (const mesh of objects) {
        mesh.geometry.morphAttributes = {};
        mesh.geometry.dispose();
        delete mesh.morphTargetInfluences;
        delete mesh.morphTargetDictionary;
      }
      materials.forEach(material => { material.needsUpdate = true; });
    }
    dust.rotation.z = Math.sin(t * 0.1) * 0.035;
    dust.position.y = Math.sin(t * 0.25) * 0.16;
    renderer.render(scene, camera);
    if (!revealed && !revealFrame && !renderer.getContext().isContextLost()) {
      revealFrame = requestAnimationFrame(() => {
        revealFrame = 0;
        if (disposed || renderer.getContext().isContextLost()) return;
        revealed = true;
        hero.classList.add('gloss-visible');
      });
    }
    if (!reduced.matches) frame = requestAnimationFrame(draw);
  }
  function wake() {
    if (!frame && visible && !document.hidden && !disposed) {
      last = 0;
      frame = requestAnimationFrame(draw);
    }
  }
  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    const aspect = w / h;
    const halfHeight = aspect < 0.9 ? 3.8 / aspect : 3.55;
    camera.left = -halfHeight * aspect;
    camera.right = halfHeight * aspect;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    wake();
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  const intersection = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible) wake();
    else { cancelAnimationFrame(frame); frame = 0; }
  });
  intersection.observe(hero);
  const onVisibility = () => {
    if (document.hidden) { cancelAnimationFrame(frame); frame = 0; }
    else wake();
  };
  const onContextLost = event => {
    event.preventDefault();
    cancelAnimationFrame(frame);
    frame = 0;
    cancelAnimationFrame(revealFrame); revealFrame = 0; revealed = false;
    hero.classList.remove('gloss-visible', 'gloss-ready', 'gloss-loading');
    window.dispatchEvent(new Event('portfolio:gloss-fallback'));
  };
  const onContextRestored = () => {
    hero.classList.add('gloss-ready', 'gloss-loading');
    window.dispatchEvent(new Event('portfolio:gloss-ready'));
    wake();
  };
  renderer.domElement.addEventListener('webglcontextlost', onContextLost);
  renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);
  const onMotion = () => wake();
  document.addEventListener('visibilitychange', onVisibility);
  reduced.addEventListener('change', onMotion);
  hero.classList.add('gloss-ready');
  resize();
  window.dispatchEvent(new Event('portfolio:gloss-ready'));

  return () => {
    disposed = true;
    cancelAnimationFrame(revealFrame);
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    intersection.disconnect();

    window.removeEventListener('resize', updateBounds);
    hero.removeEventListener('pointermove', onPointer);
    hero.removeEventListener('pointerleave', resetPointer);
    document.removeEventListener('visibilitychange', onVisibility);
    reduced.removeEventListener('change', onMotion);
    geometries.forEach(g => g.dispose());
    materials.forEach(m => m.dispose());
    dustGeometry.dispose();
    dustMaterial.dispose();
    environment.dispose();
    renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
    renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
    renderer.dispose();
    renderer.forceContextLoss();
    host.remove();
    hero.classList.remove('gloss-ready', 'gloss-visible', 'gloss-loading');
  };
}
