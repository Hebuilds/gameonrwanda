/*
  The 3D basketball in the League Centre hero (fx('ball3d')). Loaded lazily, so `three`
  is its own chunk and only capable desktops download it.
  - A sphere with an ochre pebbled skin and dark seams drawn on canvas textures (no files).
  - It turns slowly and leans toward the pointer; as the hero assembles it drops into the
    match tile and fades out.
  - Renders only while on screen and the tab is visible, pixel ratio capped at 1.5,
    and everything is disposed on unmount.
*/
import { useEffect, useRef } from 'react';
import { motion, useTransform } from 'motion/react';
import * as THREE from 'three';

const SEAM = '#1b120a';

export function skinCanvas(w, h, { seams }) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  if (seams) {
    const grad = g.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#c98530');
    grad.addColorStop(0.5, '#b7761b');
    grad.addColorStop(1, '#9c5f14');
    g.fillStyle = grad;
  } else {
    g.fillStyle = '#808080';
  }
  g.fillRect(0, 0, w, h);
  // Pebbles: thousands of tiny bumps.
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 9000; i++) {
    const x = rnd() * w;
    const y = rnd() * h;
    const r = 0.8 + rnd() * 1.4;
    g.fillStyle = seams ? `rgba(60,30,5,${0.05 + rnd() * 0.08})` : `rgba(255,255,255,${0.35 + rnd() * 0.4})`;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
  // Seams: the equator, and three circles around the x axis (two curved seams and the
  // great circle between them), projected onto three.js's sphere UVs.
  g.strokeStyle = seams ? SEAM : '#000';
  g.lineWidth = seams ? 7 : 10;
  g.lineCap = 'round';
  const toUV = (p) => {
    const theta = Math.acos(Math.max(-1, Math.min(1, p.y)));
    let phi = Math.atan2(p.z, -p.x);
    if (phi < 0) phi += Math.PI * 2;
    return [(phi / (Math.PI * 2)) * w, (theta / Math.PI) * h];
  };
  const circle = (axis, b, cAxis, angle) => {
    let prev = null;
    g.beginPath();
    for (let i = 0; i <= 720; i++) {
      const t = (i / 720) * Math.PI * 2;
      const p = axis
        .clone()
        .multiplyScalar(Math.cos(angle))
        .add(b.clone().multiplyScalar(Math.sin(angle) * Math.cos(t)))
        .add(cAxis.clone().multiplyScalar(Math.sin(angle) * Math.sin(t)));
      const [x, y] = toUV(p);
      if (!prev || Math.abs(x - prev[0]) > w / 2) g.moveTo(x, y);
      else g.lineTo(x, y);
      prev = [x, y];
    }
    g.stroke();
  };
  const X = new THREE.Vector3(1, 0, 0);
  const Y = new THREE.Vector3(0, 1, 0);
  const Z = new THREE.Vector3(0, 0, 1);
  circle(Y, X, Z, Math.PI / 2); // equator
  circle(X, Y, Z, Math.PI / 2); // the great circle through the poles
  circle(X, Y, Z, 0.95); // curved seams
  circle(X, Y, Z, Math.PI - 0.95);
  return c;
}

export default function Basketball3D({ progress, from = { x: 0.84, y: 0.52 }, to, frame }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch {
      return undefined; // no WebGL: the hero simply has no ball
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 20);
    camera.position.set(0, 0, 4.6);

    const map = new THREE.CanvasTexture(skinCanvas(1024, 512, { seams: true }));
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    const bump = new THREE.CanvasTexture(skinCanvas(1024, 512, { seams: false }));
    const geometry = new THREE.SphereGeometry(1, 64, 48);
    const material = new THREE.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 1.2, roughness: 0.78, metalness: 0 });
    const ball = new THREE.Mesh(geometry, material);
    ball.rotation.set(0.35, 0.6, 0.2);
    scene.add(ball);

    scene.add(new THREE.HemisphereLight(0xfff1dc, 0x2a1a08, 1.4));
    const key = new THREE.DirectionalLight(0xffffff, 2.6);
    key.position.set(3, 4, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xf8e9d2, 1.4);
    rim.position.set(-4, -1, -3);
    scene.add(rim);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Lean toward the pointer, with damping.
    const lean = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e) => {
      lean.tx = (e.clientY / window.innerHeight - 0.5) * 0.5;
      lean.ty = (e.clientX / window.innerWidth - 0.5) * 0.7;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let visible = true;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    });
    io.observe(canvas);
    const onVis = () => {
      if (!document.hidden && !raf) raf = requestAnimationFrame(tick);
    };
    document.addEventListener('visibilitychange', onVis);

    function tick() {
      raf = 0;
      // Stop drawing when hidden, off screen, or once the ball has dropped into the tile.
      if (!visible || document.hidden || (progress?.get() ?? 0) > 0.66) return;
      lean.x += (lean.tx - lean.x) * 0.06;
      lean.y += (lean.ty - lean.y) * 0.06;
      ball.rotation.y += 0.0045;
      ball.rotation.x = 0.35 + lean.x;
      ball.rotation.z = 0.2 + lean.y * 0.4;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    const unsub = progress?.on('change', (v) => {
      if (v <= 0.66 && !raf && visible) raf = requestAnimationFrame(tick);
    });

    return () => {
      cancelAnimationFrame(raf);
      unsub?.();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVis);
      geometry.dispose();
      material.dispose();
      map.dispose();
      bump.dispose();
      renderer.dispose();
    };
  }, [progress]);

  // Path: from beside the headline into the match tile, shrinking and fading as it lands.
  const W = frame?.w ?? 1400;
  const H = frame?.h ?? 860;
  const SIZE = Math.round(Math.min(220, W * 0.15));
  const startX = from.x * W - SIZE / 2;
  const startY = from.y * H - SIZE / 2;
  const endX = (to?.x ?? W * 0.36) - SIZE / 2;
  const endY = (to?.y ?? H * 0.4) - SIZE / 2;
  const x = useTransform(progress, [0, 0.6], [startX, endX]);
  const y = useTransform(progress, [0, 0.6], [startY, endY]);
  const scale = useTransform(progress, [0, 0.6], [1, 0.32]);
  const opacity = useTransform(progress, [0.45, 0.62], [1, 0]);

  return (
    <motion.div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-30" style={{ x, y, scale, opacity, width: SIZE, height: SIZE }}>
      <canvas ref={canvasRef} className="h-full w-full" />
    </motion.div>
  );
}
