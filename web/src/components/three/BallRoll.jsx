/*
  The 3D basketball that rolls along the giant "GAME ON" line as the page scrolls
  (fx('ball3d'), capable desktops only; loaded lazily with three.js).
  - It moves and turns by exactly the same amount, so it really rolls: the turn is the
    distance travelled divided by the ball's radius.
  - Nothing runs between scrolls: the scene is drawn only when the scroll position
    changes, and only while the band is on screen.
  - Setting it up (the renderer and two painted textures) is done in four short steps
    with a pause between them, so it never blocks the page in one long stretch.
*/
import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import * as THREE from 'three';
import { skinCanvas } from './Basketball3D.jsx';

// The share of the canvas the ball fills (the rest is breathing room for the lighting).
const FILL = 0.86;
// The stretch of the band's scroll over which the ball crosses the screen, and how far.
const FROM = 0.12;
const TO = 0.9;
const START_VW = -22;
const END_VW = 104;

const pause = () => new Promise((resolve) => setTimeout(resolve, 0));

export default function BallRoll({ target }) {
  const wrap = useRef(null);
  const canvasRef = useRef(null);
  const { scrollYProgress } = useScroll({ target, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [FROM, TO], [`${START_VW}vw`, `${END_VW}vw`]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = wrap.current;
    const undo = [];
    let dead = false;

    (async () => {
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
      } catch {
        return; // no WebGL: the band simply has no ball
      }
      undo.push(() => renderer.dispose());
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;

      await pause();
      if (dead) return;
      const map = new THREE.CanvasTexture(skinCanvas(1024, 512, { seams: true }));
      map.colorSpace = THREE.SRGBColorSpace;
      map.anisotropy = 4;
      undo.push(() => map.dispose());

      await pause();
      if (dead) return;
      const bump = new THREE.CanvasTexture(skinCanvas(1024, 512, { seams: false }));
      undo.push(() => bump.dispose());

      await pause();
      if (dead) return;
      const scene = new THREE.Scene();
      // An orthographic camera: the ball stays a true circle wherever it is on the line.
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
      camera.position.set(0, 0, 4);
      const geometry = new THREE.SphereGeometry(FILL, 64, 48);
      const material = new THREE.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 1.2, roughness: 0.74, metalness: 0 });
      undo.push(() => geometry.dispose(), () => material.dispose());
      const ball = new THREE.Mesh(geometry, material);
      scene.add(ball);
      scene.add(new THREE.HemisphereLight(0xfff4e2, 0x2a1a08, 1.5));
      const key = new THREE.DirectionalLight(0xffffff, 2.8);
      key.position.set(-3, 4, 5);
      scene.add(key);
      const rim = new THREE.DirectionalLight(0xf8e9d2, 1.2);
      rim.position.set(4, -1, -3);
      scene.add(rim);

      const base = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.5, 0.7, 0.15));
      const roll = new THREE.Quaternion();
      const Z = new THREE.Vector3(0, 0, 1);

      let size = 0;
      let travel = 0;
      let visible = false;
      let raf = 0;

      const draw = () => {
        raf = 0;
        if (dead || !visible || !size) return;
        // The same range as `x` above: distance rolled = share of the travel covered.
        const p = Math.min(1, Math.max(0, (scrollYProgress.get() - FROM) / (TO - FROM)));
        const radius = (size * FILL) / 2;
        roll.setFromAxisAngle(Z, -(p * travel) / radius);
        ball.quaternion.copy(base).premultiply(roll);
        renderer.render(scene, camera);
      };
      const queue = () => {
        if (!raf) raf = requestAnimationFrame(draw);
      };
      undo.push(() => cancelAnimationFrame(raf));

      const resize = () => {
        size = box.clientWidth;
        travel = (window.innerWidth * (END_VW - START_VW)) / 100;
        if (!size) return;
        renderer.setSize(size, size, false);
        queue();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(box);
      window.addEventListener('resize', resize);
      undo.push(() => ro.disconnect(), () => window.removeEventListener('resize', resize));

      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        queue();
      });
      io.observe(target.current ?? box);
      undo.push(() => io.disconnect(), scrollYProgress.on('change', queue));
      box.style.visibility = 'visible';
    })();

    return () => {
      dead = true;
      undo.forEach((fn) => fn());
    };
  }, [scrollYProgress, target]);

  return (
    <motion.div
      ref={wrap}
      aria-hidden="true"
      className="pointer-events-none absolute bottom-[0.02em] left-0 z-10 aspect-square w-[clamp(150px,17vw,330px)]"
      style={{ x, visibility: 'hidden' }}
    >
      <span className="ball-shadow absolute inset-x-[6%] -bottom-[5%] h-[14%]" />
      <canvas ref={canvasRef} className="relative h-full w-full" />
    </motion.div>
  );
}
