import { useRef, useMemo, useEffect, lazy, Suspense } from 'react';

const ThreeCanvas = lazy(() =>
  import('@react-three/fiber').then((m) => ({ default: m.Canvas }))
);

function ParticlePoints() {
  const ref = useRef();
  const positions = useMemo(() => {
    const count = 2500;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.5 * Math.cbrt(Math.random());
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useEffect(() => {
    let rafId;
    const mouse = { x: 0, y: 0 };
    const onMouse = (e) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouse);

    const animate = () => {
      if (ref.current) {
        ref.current.rotation.y += 0.0005;
        ref.current.rotation.x += 0.0003;
        const tx = (mouse.x * Math.PI) / 8;
        const ty = (mouse.y * Math.PI) / 8;
        ref.current.rotation.y += 0.02 * (tx - ref.current.rotation.y);
        ref.current.rotation.x += 0.02 * (ty - ref.current.rotation.x);
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouse);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <points ref={ref} rotation={[0, 0, Math.PI / 4]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        transparent
        color="#4fd1c5"
        size={0.005}
        sizeAttenuation={true}
        depthWrite={false}
      />
    </points>
  );
}

export default function Background3D() {
  return (
    <div className="fixed inset-0 -z-10 bg-brand-blue-dark pointer-events-none" aria-hidden="true">
      <Suspense fallback={null}>
        <ThreeCamera />
      </Suspense>
    </div>
  );
}

function ThreeCamera() {
  const LazyCanvas = ThreeCanvas;
  return (
    <LazyCanvas camera={{ position: [0, 0, 1.5], fov: 60 }} dpr={[1, 1.5]} gl={{ antialias: false, powerPreference: 'high-performance' }}>
      <ParticlePoints />
    </LazyCanvas>
  );
}
