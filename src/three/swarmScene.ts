import * as THREE from "three";

/**
 * The swarm, at rest: once the page is built, the cursors settle in the hero as a 3D flock.
 * Flies in the empty half of the hero, parts around the pointer, speeds up with scrolling.
 */

const COLORS = ["#f0452b", "#1f7cff", "#12a150", "#9b4dff", "#e8a200", "#e6287a", "#0aa5b8", "#f2711c"];

export function createSwarmScene(host: HTMLElement) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const compact = window.innerWidth < 720;
  const count = compact ? 34 : 78;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 32);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd8d0c0, 1.7));
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(6, 10, 14);
  scene.add(key);

  // Arrowhead in the XY plane pointing +X, turned so it flies along +Z (what lookAt aims).
  const shape = new THREE.Shape();
  shape.moveTo(10, 0);
  shape.lineTo(-7, 7);
  shape.lineTo(-3, 0);
  shape.lineTo(-7, -7);
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 2.2,
    bevelEnabled: true,
    bevelThickness: 0.6,
    bevelSize: 0.6,
    bevelSegments: 2,
  });
  geometry.center();
  geometry.rotateY(-Math.PI / 2);
  const size = compact ? 0.026 : 0.036;
  geometry.scale(size, size, size);
  const material = new THREE.MeshStandardMaterial({ roughness: 0.48, metalness: 0.06 });
  const mesh = new THREE.InstancedMesh(geometry, material, count);
  scene.add(mesh);

  const center = new THREE.Vector3();
  const radius = new THREE.Vector3(6, 5, 4);
  const pos: THREE.Vector3[] = [];
  const vel: THREE.Vector3[] = [];
  const color = new THREE.Color();
  for (let i = 0; i < count; i++) {
    pos.push(
      new THREE.Vector3((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 6),
    );
    vel.push(new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(0.08));
    mesh.setColorAt(i, color.set(COLORS[i % COLORS.length]));
  }

  const layout = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    renderer.setSize(w, h);
    camera.aspect = w / Math.max(h, 1);
    camera.updateProjectionMatrix();
    const halfH = camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const halfW = halfH * camera.aspect;
    if (compact) {
      // Phones: the empty band between the top labels and the title.
      center.set(0, halfH * 0.5, 0);
      radius.set(halfW * 0.78, halfH * 0.16, 2.5);
    } else {
      center.set(halfW * 0.56, halfH * 0.04, 0);
      radius.set(halfW * 0.3, halfH * 0.46, 4);
    }
  };
  layout();

  // Pointer, projected on the z = 0 plane in world space.
  const ndc = new THREE.Vector2();
  const ray = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const pointer = new THREE.Vector3();
  let hasPointer = false;
  const onPointer = (e: PointerEvent) => {
    const r = host.getBoundingClientRect();
    hasPointer = e.clientY >= r.top && e.clientY <= r.bottom;
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  };
  let boost = 0;
  let lastY = window.scrollY;
  const onScroll = () => {
    boost = Math.min(boost + Math.abs(window.scrollY - lastY) * 0.004, 2.5);
    lastY = window.scrollY;
  };

  const dummy = new THREE.Object3D();
  const acc = new THREE.Vector3();
  const tmp = new THREE.Vector3();
  let t = 0;
  let born = 0;

  const step = (dt: number) => {
    const f = dt / 16.67;
    t += dt * 0.001;
    born = Math.min(born + dt / 1400, 1);
    boost *= Math.pow(0.95, f);
    if (hasPointer) {
      ray.setFromCamera(ndc, camera);
      ray.ray.intersectPlane(plane, pointer);
    }
    camera.position.x += ((hasPointer ? ndc.x * 0.9 : 0) - camera.position.x) * 0.04 * f;
    camera.position.y += ((hasPointer ? ndc.y * 0.6 : 0) - camera.position.y) * 0.04 * f;
    camera.lookAt(0, 0, 0);

    const max = 0.11 * (1 + boost);
    const grow = 1 - Math.pow(1 - born, 3);
    for (let i = 0; i < count; i++) {
      const p = pos[i];
      const v = vel[i];
      acc.set(0, 0, 0);
      // Stay inside the ellipsoid.
      tmp.subVectors(center, p);
      const k = (tmp.x / radius.x) ** 2 + (tmp.y / radius.y) ** 2 + (tmp.z / radius.z) ** 2;
      if (k > 1) acc.addScaledVector(tmp, 0.0016 * k);
      // Wander.
      acc.x += Math.sin(t * 0.7 + i * 1.3) * 0.0035;
      acc.y += Math.cos(t * 0.53 + i * 0.7) * 0.0035;
      acc.z += Math.sin(t * 0.41 + i) * 0.0025;
      // Personal space.
      for (let j = 0; j < count; j++) {
        if (j === i) continue;
        tmp.subVectors(p, pos[j]);
        const d2 = tmp.lengthSq();
        if (d2 > 0 && d2 < 0.9) acc.addScaledVector(tmp, 0.0025 / d2);
      }
      // Part around the pointer.
      if (hasPointer) {
        tmp.subVectors(p, pointer);
        const d = tmp.length();
        if (d < 4 && d > 0) acc.addScaledVector(tmp, ((4 - d) / d) * 0.012);
      }
      v.addScaledVector(acc, f);
      const speed = v.length();
      if (speed > max) v.multiplyScalar(max / speed);
      else if (speed < 0.03) v.multiplyScalar(0.03 / Math.max(speed, 1e-4));
      p.addScaledVector(v, f);

      dummy.position.copy(p);
      dummy.lookAt(tmp.copy(p).add(v));
      dummy.scale.setScalar(grow);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  };

  let raf = 0;
  let last = performance.now();
  let inView = true;
  const frame = (now: number) => {
    step(Math.min(now - last, 50));
    last = now;
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  };
  const sync = () => {
    cancelAnimationFrame(raf);
    if (inView && !document.hidden && !reduced) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };

  const io = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    sync();
  });
  io.observe(host);
  const ro = new ResizeObserver(() => {
    layout();
    if (reduced) renderer.render(scene, camera);
  });
  ro.observe(host);
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("pointermove", onPointer, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });

  if (reduced) {
    // A still flock: settle the positions, draw once.
    born = 1;
    for (let i = 0; i < 120; i++) step(16);
    renderer.render(scene, camera);
  } else sync();

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    document.removeEventListener("visibilitychange", sync);
    window.removeEventListener("pointermove", onPointer);
    window.removeEventListener("scroll", onScroll);
    geometry.dispose();
    material.dispose();
    mesh.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
