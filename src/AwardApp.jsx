import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, Stars } from '@react-three/drei';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  BrainCircuit,
  ChevronDown,
  DatabaseZap,
  Eye,
  GitBranch,
  LockKeyhole,
  Menu,
  Play,
  Search,
  Sparkles,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { Suspense, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

const navLinks = [
  ['Features', '#features'],
  ['Evolution', '#network-evolution'],
  ['Use Cases', '#use-cases'],
  ['FAQ', '#faq'],
];

const features = [
  ['Memory Ingestion', 'Ideas, notes, files, clips, and conversations flow into one living neural archive.', DatabaseZap],
  ['Instant Recall', 'Ask in natural language and MemoryVault reconstructs the right context from the graph.', BrainCircuit],
  ['Autonomous Linking', 'Related thoughts pull toward each other and form new pathways without manual tagging.', GitBranch],
  ['Chronological Intelligence', 'Your learning history becomes a browsable signal, not a forgotten pile of notes.', Eye],
  ['Collective Spaces', 'Teams share living context maps for research, product decisions, and internal knowledge.', Users],
  ['Private by Design', 'Encrypted vault logic, exportable data, and access controls keep the network yours.', LockKeyhole],
];

const personas = {
  Student: {
    prompt: 'Connect lecture notes, papers, flashcards, and exam prep into one adaptive study graph.',
    nodes: ['Lecture', 'Paper', 'Formula', 'Exam', 'Flashcard', 'Essay'],
    connections: ['Lecture -> Formula', 'Paper -> Essay', 'Exam -> Flashcard'],
    preview: ['Exam topic gap detected', 'Paper linked to lecture 07', 'Recall set updated'],
  },
  Researcher: {
    prompt: 'Track sources, hypotheses, contradictory findings, and emerging patterns across months of research.',
    nodes: ['Source', 'Hypothesis', 'Finding', 'Citation', 'Method', 'Pattern'],
    connections: ['Source -> Citation', 'Finding -> Pattern', 'Method -> Hypothesis'],
    preview: ['Contradiction cluster found', 'Citation chain expanded', 'Method note resurfaced'],
  },
  Founder: {
    prompt: 'Fuse customer calls, market signals, product bets, and investor notes into a strategic memory layer.',
    nodes: ['Call', 'Pain Point', 'Market', 'Roadmap', 'Investor', 'Metric'],
    connections: ['Call -> Pain Point', 'Market -> Roadmap', 'Metric -> Investor'],
    preview: ['Churn risk signal linked', 'Investor note matched', 'Roadmap bet reinforced'],
  },
  'Product Manager': {
    prompt: 'Turn feedback, specs, experiments, and decisions into a living product intelligence map.',
    nodes: ['Feedback', 'Spec', 'Experiment', 'Decision', 'Persona', 'Launch'],
    connections: ['Feedback -> Spec', 'Experiment -> Decision', 'Persona -> Launch'],
    preview: ['Spec conflict detected', 'Launch risk connected', 'Experiment insight saved'],
  },
};

const faqs = [
  ['What makes MemoryVault different from a notes app?', 'It is designed around relationships. The interface treats knowledge as a living graph that rearranges around what you save, search, and revisit.'],
  ['Does the graph grow automatically?', 'Yes. The demo visualizes the product concept: new memories become nodes, related ideas attract each other, and older context remains searchable.'],
  ['Is this for individuals or teams?', 'Both. Individuals get a second brain, while teams get shared context spaces for research, product, and operating knowledge.'],
  ['Can I control my data?', 'The product concept is privacy-first, with encrypted storage, access controls, and portable exports.'],
  ['Does this demo use paid APIs?', 'No. It is a front-end demo with coded visuals, animation, and mock interface data.'],
];

function LivingNetwork() {
  return (
    <div className="fixed inset-0 z-0 opacity-45">
      <Canvas camera={{ position: [0, 0, 10], fov: 58 }} dpr={[1, 1.65]}>
        <Suspense fallback={null}>
          <color attach="background" args={['#050505']} />
          <fog attach="fog" args={['#050505', 10, 30]} />
          <ambientLight intensity={0.28} />
          <pointLight position={[5, 5, 5]} intensity={8} color="#b85cff" />
          <pointLight position={[-5, -3, 3]} intensity={4} color="#ff4fb8" />
          <Stars radius={72} depth={34} count={160} factor={1.15} fade speed={0.08} />
          <MouseCamera />
          <NeuralMatter />
        </Suspense>
      </Canvas>
    </div>
  );
}

function MouseCamera() {
  useFrame(({ camera, pointer }, delta) => {
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 1.35, 3, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointer.y * 0.85, 3, delta);
    camera.rotation.z = THREE.MathUtils.damp(camera.rotation.z, pointer.x * -0.035, 3, delta);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function NeuralMatter() {
  const particles = useRef();
  const beams = useRef();

  const nodes = useMemo(() => {
    return Array.from({ length: 18 }, (_, index) => ({
      seed: index * 0.73,
      x: (Math.random() - 0.5) * 13,
      y: (Math.random() - 0.5) * 8,
      z: (Math.random() - 0.5) * 10,
    }));
  }, []);

  const particleGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const coords = new Float32Array(110 * 3);
    for (let i = 0; i < 110; i += 1) {
      coords[i * 3] = (Math.random() - 0.5) * 23;
      coords[i * 3 + 1] = (Math.random() - 0.5) * 14;
      coords[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(coords, 3));
    return geometry;
  }, []);

  const beamGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(5 * 2 * 3), 3));
    return geometry;
  }, []);

  useFrame(({ clock }, delta) => {
    const time = clock.elapsedTime;
    if (particles.current) {
      particles.current.rotation.y += delta * 0.018;
      particles.current.rotation.x = Math.sin(time * 0.08) * 0.08;
    }
    if (beams.current) {
      const attr = beams.current.geometry.attributes.position;
      for (let i = 0; i < 5; i += 1) {
        const a = nodes[(i * 2) % nodes.length];
        const b = nodes[(i * 7 + 11) % nodes.length];
        attr.array.set(
          [
            a.x + Math.sin(time * 0.38 + a.seed) * 0.8,
            a.y + Math.cos(time * 0.32 + a.seed) * 0.55,
            a.z + Math.sin(time * 0.27 + a.seed) * 0.85,
            b.x + Math.sin(time * 0.35 + b.seed) * 0.8,
            b.y + Math.cos(time * 0.29 + b.seed) * 0.55,
            b.z + Math.sin(time * 0.24 + b.seed) * 0.85,
          ],
          i * 6,
        );
      }
      attr.needsUpdate = true;
    }
  });

  return (
    <group>
      <points ref={particles} geometry={particleGeometry}>
        <pointsMaterial color="#c77dff" size={0.012} transparent opacity={0.12} depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
      <lineSegments ref={beams} geometry={beamGeometry}>
        <lineBasicMaterial color="#ff4fb8" transparent opacity={0.018} blending={THREE.AdditiveBlending} />
      </lineSegments>
    </group>
  );
}

function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 46, filter: 'blur(12px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Section({ id, eyebrow, title, children, className = '' }) {
  return (
    <section id={id} className={`relative z-10 mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:py-28 ${className}`}>
      {(eyebrow || title) && (
        <Reveal className="mx-auto mb-14 max-w-4xl text-center">
          {eyebrow && <p className="award-eyebrow">{eyebrow}</p>}
          {title && <h2 className="award-title">{title}</h2>}
        </Reveal>
      )}
      {children}
    </section>
  );
}

function TiltSurface({ children, className = '' }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-80, 80], [4, -4]);
  const rotateY = useTransform(x, [-80, 80], [-4, 4]);

  return (
    <motion.div
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set(event.clientX - rect.left - rect.width / 2);
        y.set(event.clientY - rect.top - rect.height / 2);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      whileHover={{ y: -8, scale: 1.012 }}
      transition={{ type: 'spring', stiffness: 240, damping: 20 }}
      className={`neural-surface ${className}`}
    >
      {children}
    </motion.div>
  );
}

function Button({ children, variant = 'primary', href = '#dashboard-preview', className = '' }) {
  return (
    <motion.a
      href={href}
      whileHover={{ y: -3, scale: 1.035 }}
      whileTap={{ scale: 0.97 }}
      className={`plasma-button ${variant === 'ghost' ? 'plasma-button-ghost' : ''} ${className}`}
    >
      {children}
    </motion.a>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/8 bg-[#050505]/55 backdrop-blur-2xl">
      <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#" className="flex items-center gap-3 text-lg font-black tracking-tight text-white">
          <span className="logo-orb"><BrainCircuit size={20} /></span>
          MemoryVault AI
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map(([label, href]) => (
            <a key={label} href={href} className="text-sm text-white/60 transition hover:text-[#f6b35a]">
              {label}
            </a>
          ))}
        </div>
        <div className="hidden md:block"><Button className="px-4 py-2.5">Start Free</Button></div>
        <button aria-label="Toggle navigation" onClick={() => setOpen((value) => !value)} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white md:hidden">
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>
      {open && (
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="mx-4 mb-4 rounded-3xl border border-white/10 bg-[#100920]/95 p-4 shadow-[0_0_60px_rgba(179,92,255,.22)] md:hidden">
          {navLinks.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)} className="block rounded-2xl px-3 py-3 text-sm text-white/72 hover:bg-white/8">
              {label}
            </a>
          ))}
          <Button className="mt-3 w-full">Start Free</Button>
        </motion.div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="relative z-10 flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-28 sm:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_72%_42%,rgba(126,44,255,.2),transparent_34%),linear-gradient(180deg,rgba(5,5,5,.08),#050505_96%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[0.78fr_1.22fr] xl:gap-24">
        <div>
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="hero-signal">
            <Sparkles size={15} /> A living knowledge network, not another note vault
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.08 }} className="cinema-title">
            Your AI Second Brain<br />That Never Forgets
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.18 }} className="mt-7 max-w-2xl text-xl leading-9 text-white/70">
            Capture what matters. Connect what belongs. Recall anything the moment you need it.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button>Start Free <ArrowRight size={17} /></Button>
            <Button variant="ghost" href="#network-evolution"><Play size={16} /> Watch Network Form</Button>
          </motion.div>
        </div>
        <HeroCore />
      </div>
    </section>
  );
}

function HeroCore() {
  return (
    <div className="hero-core hero-sphere-stage">
      <Canvas camera={{ position: [0, 0, 6.8], fov: 48 }} dpr={[1, 1.8]}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.58} />
          <pointLight position={[4, 5, 4]} intensity={22} color="#b85cff" />
          <pointLight position={[-4, -2, 3]} intensity={15} color="#ff4fb8" />
          <pointLight position={[0, -4, 3]} intensity={8} color="#f6b35a" />
          <EvolvingCore />
        </Suspense>
      </Canvas>
    </div>
  );
}

function EvolvingCore() {
  const group = useRef();
  const ambient = useRef();
  const nodeRefs = useRef([]);
  const beamRefs = useRef([]);
  const innerNodeRefs = useRef([]);
  const innerBeamRefs = useRef([]);
  const clusterNodeRefs = useRef([]);
  const clusterBeamRefs = useRef([]);
  const signalRefs = useRef([]);
  const innerSignalRefs = useRef([]);
  const labels = ['Capture', 'Connect', 'Build', 'Discover', 'Recall'];

  const ambientGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const coords = new Float32Array(180 * 3);
    for (let i = 0; i < 180; i += 1) {
      coords[i * 3] = (Math.random() - 0.5) * 6.4;
      coords[i * 3 + 1] = (Math.random() - 0.5) * 4.6;
      coords[i * 3 + 2] = (Math.random() - 0.5) * 4.6;
    }
    geometry.setAttribute('position', new THREE.BufferAttribute(coords, 3));
    return geometry;
  }, []);

  const base = useMemo(() => labels.map((_, index) => ({
    angle: (index / labels.length) * Math.PI * 2,
    radius: 2.05,
    z: index % 2 ? 0.34 : -0.34,
  })), []);

  const innerBase = useMemo(() => [
    [-0.66, 0.36, 0.28],
    [-0.38, 0.58, -0.18],
    [0.48, 0.46, -0.22],
    [0.78, 0.12, 0.18],
    [0.58, -0.38, 0.25],
    [0.08, -0.58, -0.28],
    [-0.46, -0.44, 0.18],
    [-0.82, -0.08, -0.14],
    [0.02, 0.02, 0.44],
  ], []);

  const innerLinks = useMemo(() => [
    [0, 1],
    [1, 8],
    [2, 3],
    [2, 8],
    [3, 4],
    [4, 8],
    [5, 6],
    [5, 8],
    [6, 7],
    [7, 0],
    [0, 8],
    [3, 8],
  ], []);

  const clusterBase = useMemo(() => [
    [-0.28, 0.22, 0.62],
    [-0.12, 0.08, 0.7],
    [0.22, 0.26, 0.58],
    [0.28, -0.18, -0.58],
    [0.08, -0.02, -0.7],
    [-0.24, -0.22, -0.56],
  ], []);

  const clusterLinks = useMemo(() => [
    [0, 1],
    [1, 2],
    [3, 4],
    [4, 5],
    [1, 8],
    [4, 8],
  ], []);

  useFrame(({ clock }) => {
    const time = clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = Math.sin(time * 0.23) * 0.32;
      group.current.rotation.x = Math.sin(time * 0.16) * 0.13;
    }
    if (ambient.current) {
      ambient.current.rotation.y += 0.0018;
      ambient.current.rotation.z = Math.sin(time * 0.1) * 0.08;
    }
    nodeRefs.current.forEach((node, index) => {
      if (!node) return;
      const item = base[index];
      const radius = item.radius + Math.sin(time * 0.42 + index) * 0.16;
      node.position.set(
        Math.cos(item.angle + time * 0.08) * radius,
        Math.sin(item.angle + time * 0.1) * radius * 0.78,
        item.z + Math.sin(time * 0.36 + index) * 0.24,
      );
      node.scale.setScalar(1 + Math.sin(time * 1.2 + index) * 0.08);
    });
    innerNodeRefs.current.forEach((node, index) => {
      if (!node) return;
      const [x, y, z] = innerBase[index];
      node.position.set(
        x + Math.sin(time * 0.38 + index) * 0.06,
        y + Math.cos(time * 0.34 + index) * 0.05,
        z + Math.sin(time * 0.3 + index) * 0.05,
      );
      node.scale.setScalar(1 + Math.sin(time * 1.15 + index) * 0.08);
    });
    innerBeamRefs.current.forEach((beam, index) => {
      const [from, to] = innerLinks[index];
      const a = innerNodeRefs.current[from];
      const b = innerNodeRefs.current[to];
      if (!beam || !a || !b) return;
      const midpoint = a.position.clone().add(b.position).multiplyScalar(0.5);
      midpoint.z += 0.12 + Math.sin(time * 0.22 + index) * 0.05;
      const curve = new THREE.CatmullRomCurve3([a.position, midpoint, b.position]);
      beam.geometry.setFromPoints(curve.getPoints(18));
      beam.material.opacity = 0.15 + Math.sin(time * 0.82 + index) * 0.05;
      const signal = innerSignalRefs.current[index];
      if (signal) {
        signal.position.copy(curve.getPoint((time * 0.12 + index * 0.11) % 1));
        signal.material.opacity = 0.22 + Math.sin(time * 1.4 + index) * 0.12;
      }
    });
    clusterNodeRefs.current.forEach((node, index) => {
      if (!node) return;
      const [x, y, z] = clusterBase[index];
      node.position.set(
        x + Math.sin(time * 0.44 + index) * 0.035,
        y + Math.cos(time * 0.4 + index) * 0.032,
        z + Math.sin(time * 0.36 + index) * 0.04,
      );
      node.scale.setScalar(1 + Math.sin(time * 1.35 + index) * 0.06);
    });
    clusterBeamRefs.current.forEach((beam, index) => {
      const [from, to] = clusterLinks[index];
      const a = clusterNodeRefs.current[from];
      const b = to === 8 ? innerNodeRefs.current[8] : clusterNodeRefs.current[to];
      if (!beam || !a || !b) return;
      const midpoint = a.position.clone().add(b.position).multiplyScalar(0.5);
      midpoint.z += Math.sin(time * 0.26 + index) * 0.04;
      const curve = new THREE.CatmullRomCurve3([a.position, midpoint, b.position]);
      beam.geometry.setFromPoints(curve.getPoints(14));
      beam.material.opacity = 0.1 + Math.sin(time * 0.72 + index) * 0.04;
    });
    beamRefs.current.forEach((beam, index) => {
      const a = nodeRefs.current[index];
      if (!beam || !a) return;
      const mid = a.position.clone().multiplyScalar(0.42);
      mid.z += Math.sin(time * 0.28 + index) * 0.25;
      const curve = new THREE.CatmullRomCurve3([a.position, mid, new THREE.Vector3(0, 0, 0)]);
      beam.geometry.setFromPoints(curve.getPoints(28));
      beam.material.opacity = 0.24 + Math.sin(time * 0.95 + index * 0.8) * 0.1;
      const signal = signalRefs.current[index];
      if (signal) {
        const progress = (time * 0.16 + index * 0.19) % 1;
        signal.position.copy(curve.getPoint(progress));
        signal.scale.setScalar(0.55 + Math.sin(time * 2.2 + index) * 0.12);
      }
    });
  });

  return (
    <group ref={group}>
      <points ref={ambient} geometry={ambientGeometry}>
        <pointsMaterial color="#f6b35a" size={0.018} transparent opacity={0.42} depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
      <mesh>
        <sphereGeometry args={[0.62, 48, 48]} />
        <meshStandardMaterial color="#15091f" emissive="#7e2cff" emissiveIntensity={0.7} roughness={0.34} metalness={0.22} transparent opacity={0.92} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.22, 48, 48]} />
        <meshBasicMaterial color="#b85cff" transparent opacity={0.055} depthWrite={false} />
      </mesh>
      {innerBase.map((_, index) => (
        <mesh key={`inner-node-${index}`} ref={(element) => { innerNodeRefs.current[index] = element; }}>
          <sphereGeometry args={[index === 8 ? 0.075 : 0.048, 18, 18]} />
          <meshStandardMaterial color={index % 3 === 0 ? '#f6b35a' : index % 2 ? '#ff4fb8' : '#b85cff'} emissive={index % 3 === 0 ? '#f6b35a' : index % 2 ? '#ff4fb8' : '#b85cff'} emissiveIntensity={1.15} />
        </mesh>
      ))}
      {innerLinks.map((_, index) => (
        <line key={`inner-beam-${index}`} ref={(element) => { innerBeamRefs.current[index] = element; }}>
          <bufferGeometry />
          <lineBasicMaterial color={index % 2 ? '#ff4fb8' : '#b85cff'} transparent opacity={0.16} blending={THREE.AdditiveBlending} />
        </line>
      ))}
      {innerLinks.map((_, index) => (
        <mesh key={`inner-signal-${index}`} ref={(element) => { innerSignalRefs.current[index] = element; }}>
          <sphereGeometry args={[0.018, 10, 10]} />
          <meshBasicMaterial color={index % 3 === 0 ? '#f6b35a' : '#ff4fb8'} transparent opacity={0.28} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}
      {clusterBase.map((_, index) => (
        <mesh key={`cluster-node-${index}`} ref={(element) => { clusterNodeRefs.current[index] = element; }}>
          <sphereGeometry args={[0.03, 12, 12]} />
          <meshStandardMaterial color={index < 3 ? '#b85cff' : '#f6b35a'} emissive={index < 3 ? '#b85cff' : '#f6b35a'} emissiveIntensity={0.9} transparent opacity={0.86} />
        </mesh>
      ))}
      {clusterLinks.map((_, index) => (
        <line key={`cluster-beam-${index}`} ref={(element) => { clusterBeamRefs.current[index] = element; }}>
          <bufferGeometry />
          <lineBasicMaterial color={index < 3 ? '#b85cff' : '#f6b35a'} transparent opacity={0.1} blending={THREE.AdditiveBlending} />
        </line>
      ))}
      {labels.map((label, index) => (
        <group key={label} ref={(element) => { nodeRefs.current[index] = element; }}>
          <mesh>
            <torusGeometry args={[0.22, 0.006, 8, 48]} />
            <meshBasicMaterial color={index % 2 ? '#ff4fb8' : '#b85cff'} transparent opacity={0.42} />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.14, 32, 32]} />
            <meshStandardMaterial color={index % 3 === 0 ? '#f6b35a' : index % 2 ? '#ff4fb8' : '#b85cff'} emissive={index % 3 === 0 ? '#f6b35a' : index % 2 ? '#ff4fb8' : '#b85cff'} emissiveIntensity={1.75} />
          </mesh>
          <Html transform position={[0, -0.48, 0]} distanceFactor={7.8}>
            <div className="micro-label">{label}</div>
          </Html>
        </group>
      ))}
      {labels.map((label, index) => (
        <line key={`${label}-beam`} ref={(element) => { beamRefs.current[index] = element; }}>
          <bufferGeometry />
          <lineBasicMaterial color={index % 2 ? '#ff4fb8' : '#b85cff'} transparent opacity={0.55} blending={THREE.AdditiveBlending} />
        </line>
      ))}
      {labels.map((label, index) => (
        <mesh key={`${label}-signal`} ref={(element) => { signalRefs.current[index] = element; }}>
          <sphereGeometry args={[0.038, 16, 16]} />
          <meshBasicMaterial color="#f6b35a" transparent opacity={0.78} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}
    </group>
  );
}

function SocialProof() {
  return (
    <Section className="py-14 lg:py-16">
      <Reveal>
        <p className="mb-7 text-center text-sm text-white/48">Trusted by modern learners, creators, and fast-moving teams</p>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {['NOVA LABS', 'ATLAS EDU', 'FLOWTEAM', 'KINETIC', 'FOUNDRY'].map((logo) => (
            <div key={logo} className="signal-logo">{logo}</div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

function Features() {
  return (
    <Section id="features" eyebrow="Network Abilities" title="MemoryVault behaves less like software and more like a living thought field.">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {features.map(([title, text, Icon], index) => (
          <Reveal key={title} delay={index * 0.04}>
            <TiltSurface className="min-h-64 p-6">
              <div className="energy-icon"><Icon size={23} /></div>
              <h3 className="mb-3 text-2xl font-black tracking-tight text-white">{title}</h3>
              <p className="leading-7 text-white/60">{text}</p>
            </TiltSurface>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function NetworkEvolution() {
  const orbitNodes = ['Capture', 'Connect', 'Build', 'Discover', 'Recall'];

  return (
    <section id="network-evolution" className="network-evolution-section">
      <Reveal className="mx-auto mb-10 max-w-3xl text-center">
        <p className="award-eyebrow">Network Evolution</p>
        <h2 className="network-evolution-title">How MemoryVault Evolves Knowledge</h2>
        <p className="mt-4 text-lg leading-8 text-white/58">
          Every saved idea becomes part of a living network that grows smarter over time.
        </p>
      </Reveal>
      <div className="orbital-evolution">
        <div className="orbital-particle particle-one" />
        <div className="orbital-particle particle-two" />
        <div className="orbital-particle particle-three" />
        <svg className="orbital-lines" viewBox="0 0 720 620" aria-hidden="true">
          <defs>
            <linearGradient id="orbitalLine" x1="0" x2="1">
              <stop stopColor="#b85cff" />
              <stop offset="0.55" stopColor="#ff4fb8" />
              <stop offset="1" stopColor="#f6b35a" />
            </linearGradient>
          </defs>
          {[
            'M360 110 C350 190 350 230 360 310',
            'M598 235 C515 248 440 270 360 310',
            'M508 505 C455 440 410 372 360 310',
            'M212 505 C265 438 310 372 360 310',
            'M122 235 C205 248 280 270 360 310',
          ].map((path) => (
            <motion.path
              key={path}
              d={path}
              fill="none"
              stroke="url(#orbitalLine)"
              strokeWidth="1.8"
              strokeLinecap="round"
              initial={{ pathLength: 0.15, opacity: 0.24 }}
              whileInView={{ pathLength: 1, opacity: 0.72 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            />
          ))}
        </svg>
        <div className="orbital-core">
          <div className="orbital-core-inner">
            <BrainCircuit className="mx-auto mb-3 text-[#f6b35a]" size={34} />
            <p>MemoryVault Core</p>
          </div>
        </div>
        {orbitNodes.map((node, index) => (
          <motion.div
            key={node}
            className={`orbit-node orbit-node-${index + 1}`}
            initial={{ opacity: 0, scale: 0.82 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
          >
            {node}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    ['Capture anything', 'Drop notes, links, files, transcripts, research, and raw ideas into the field.'],
    ['The network self-organizes', 'Related thoughts pull toward each other and form weighted pathways.'],
    ['Recall becomes cinematic', 'Search by meaning and the interface reconstructs the exact context path.'],
  ];

  return (
    <Section id="how-it-works" eyebrow="Sequence" title="A three-part memory ritual, automated by the graph.">
      <div className="mx-auto grid max-w-5xl gap-5">
        {steps.map(([title, text], index) => (
          <Reveal key={title} delay={index * 0.08}>
            <TiltSurface className="grid gap-5 p-7 md:grid-cols-[82px_1fr]">
              <div className="step-glyph">{index + 1}</div>
              <div>
                <h3 className="text-3xl font-black tracking-tight text-white">{title}</h3>
                <p className="mt-3 leading-8 text-white/62">{text}</p>
              </div>
            </TiltSurface>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function InteractiveUseCases() {
  const [active, setActive] = useState('Student');
  const persona = personas[active];

  return (
    <Section id="use-cases" eyebrow="Interactive Use Cases" title="The network rearranges around the mind using it.">
      <Reveal>
        <div className="use-case-shell">
          <div className="persona-tabs">
            {Object.keys(personas).map((name) => (
              <button key={name} onClick={() => setActive(name)} className={`persona-tab ${active === name ? 'active' : ''}`}>
                {name}
              </button>
            ))}
          </div>
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 18, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.45 }}
            className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr]"
          >
            <div className="persona-brief">
              <p className="award-eyebrow mb-3 text-left">{active} Mode</p>
              <h3 className="text-4xl font-black tracking-tight text-white">{active} knowledge field</h3>
              <p className="mt-5 text-lg leading-8 text-white/64">{persona.prompt}</p>
              <div className="mt-7 space-y-3">
                {persona.connections.map((connection) => (
                  <div key={connection} className="trace-row">{connection}</div>
                ))}
              </div>
              <div className="persona-preview">
                <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-[#f6b35a]">Live preview</p>
                {persona.preview.map((item) => (
                  <motion.div key={`${active}-${item}`} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="preview-row">
                    {item}
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="persona-network">
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 720 430" aria-hidden="true">
                <defs>
                  <linearGradient id="personaLine" x1="0" x2="1">
                    <stop stopColor="#7e2cff" />
                    <stop offset="0.55" stopColor="#ff4fb8" />
                    <stop offset="1" stopColor="#f6b35a" />
                  </linearGradient>
                </defs>
                {[
                  'M150 115 C265 80 325 110 365 205',
                  'M365 205 C460 125 530 130 585 180',
                  'M365 205 C300 295 230 320 155 305',
                  'M365 205 C440 310 510 328 585 292',
                  'M150 115 C160 225 210 280 365 205',
                ].map((path, index) => (
                  <motion.path
                    key={`${active}-${path}`}
                    d={path}
                    fill="none"
                    stroke="url(#personaLine)"
                    strokeWidth="2.2"
                    strokeDasharray="8 12"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.78 }}
                    transition={{ duration: 0.75, delay: index * 0.06 }}
                  />
                ))}
              </svg>
              {persona.nodes.map((node, index) => {
                const positions = ['left-[14%] top-[20%]', 'left-[43%] top-[14%]', 'right-[12%] top-[34%]', 'left-[18%] bottom-[22%]', 'left-[47%] bottom-[17%]', 'right-[14%] bottom-[26%]'];
                return <motion.div key={`${active}-${node}`} initial={{ scale: 0.82, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: index * 0.05 }} className={`persona-node ${positions[index]}`}>{node}</motion.div>;
              })}
              <div className="persona-core">live graph</div>
            </div>
          </motion.div>
        </div>
      </Reveal>
    </Section>
  );
}

function DashboardPreview() {
  return (
    <Section id="dashboard-preview" eyebrow="Interface Vision" title="A sci-fi command surface for living knowledge, not a standard SaaS dashboard.">
      <Reveal>
        <div className="command-shell command-shell-showcase">
          <div className="command-top">
            <div>
              <p className="award-eyebrow mb-2 text-left">MemoryVault Command Field</p>
              <h3 className="text-3xl font-black tracking-tight text-white">Creative Strategy Vault</h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-white/48">A live memory field where saved ideas, customer signals, and team decisions become searchable intelligence.</p>
            </div>
            <div className="command-search"><Search size={17} /> Ask: "What changed after onboarding call 11?"</div>
          </div>
          <div className="grid gap-4 p-4 lg:grid-cols-[250px_1fr_300px]">
            <aside className="control-rail hidden lg:block">
              {['Inbox', 'Graph Field', 'Timeline', 'Team Memory', 'Automations'].map((item, index) => (
                <div key={item} className={`rail-item ${index === 1 ? 'active' : ''}`}>{item}</div>
              ))}
              <div className="mt-8 rounded-3xl border border-[#f6b35a]/25 bg-[#f6b35a]/8 p-4">
                <Zap className="mb-3 text-[#f6b35a]" />
                <p className="text-sm font-bold text-white">Signal intensity</p>
                <p className="mt-2 text-xs leading-5 text-white/52">3,284 encrypted objects indexed.</p>
              </div>
            </aside>
            <div className="graph-console min-h-[540px]">
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-white/50">Live knowledge topology</p>
                  <h4 className="text-xl font-black text-white">Growth map</h4>
                </div>
                <div className="rounded-full border border-[#f6b35a]/30 bg-[#f6b35a]/10 px-3 py-1 text-xs font-bold text-[#f6b35a]">+28 nodes today</div>
              </div>
              <div className="product-graph">
                <div className="graph-rings" />
                <svg className="absolute inset-0 h-full w-full" viewBox="0 0 680 430" aria-hidden="true">
                  <defs>
                    <linearGradient id="dashLine" x1="0" x2="1">
                      <stop stopColor="#7e2cff" />
                      <stop offset="0.55" stopColor="#ff4fb8" />
                      <stop offset="1" stopColor="#f6b35a" />
                    </linearGradient>
                  </defs>
                  {[
                    'M125 120 C240 86 315 90 390 82',
                    'M390 82 C430 148 492 160 552 158',
                    'M552 158 C505 248 440 270 370 268',
                    'M370 268 C286 302 220 314 150 312',
                    'M150 312 C194 222 196 158 125 120',
                    'M390 82 C360 170 360 220 370 268',
                  ].map((path) => (
                    <path key={path} d={path} fill="none" stroke="url(#dashLine)" strokeWidth="2" strokeDasharray="7 10" opacity=".78" />
                  ))}
                </svg>
                {[
                  ['Research', 'left-[14%] top-[28%]'],
                  ['Positioning', 'left-[42%] top-[14%]'],
                  ['Launch', 'left-[66%] top-[36%]'],
                  ['Users', 'left-[46%] top-[58%]'],
                  ['Retention', 'left-[22%] top-[68%]'],
                ].map(([label, pos]) => <div key={label} className={`product-node ${pos}`}>{label}</div>)}
                <div className="graph-insight left-[7%] top-[7%]">Hidden relation detected</div>
                <div className="graph-insight right-[6%] bottom-[7%]">Recall path: 0.42s</div>
              </div>
            </div>
            <aside className="grid gap-4">
              <SignalPanel title="Recent traces" items={['Positioning objections from demo calls', 'Thread on memory retention', 'Landing page angle: never lose ideas']} />
              <SignalPanel title="Graph suggestions" items={['Connect onboarding notes to Q2 roadmap', 'Review dormant idea from March', 'Summarize 11 research clips']} accent />
              <div className="control-rail">
                <h4 className="mb-4 font-black text-white">AI confidence</h4>
                {['Recall precision', 'Topic density', 'Team alignment'].map((label, index) => (
                  <div key={label} className="mb-4">
                    <div className="mb-2 flex justify-between text-xs text-white/55"><span>{label}</span><span>{91 + index * 3}%</span></div>
                    <div className="h-2 rounded-full bg-white/8"><div className="h-full rounded-full bg-gradient-to-r from-[#7e2cff] via-[#ff4fb8] to-[#f6b35a]" style={{ width: `${91 + index * 3}%` }} /></div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

function SignalPanel({ title, items, accent = false }) {
  return (
    <div className={`control-rail ${accent ? 'control-rail-accent' : ''}`}>
      <h4 className="mb-4 font-black text-white">{title}</h4>
      <div className="space-y-3">
        {items.map((item) => <div key={item} className="trace-row">{item}</div>)}
      </div>
    </div>
  );
}

function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <Section id="faq" eyebrow="FAQ" title="Questions before you enter the vault?">
      <div className="mx-auto max-w-3xl space-y-3">
        {faqs.map(([q, a], index) => (
          <Reveal key={q} delay={index * 0.03}>
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/6 backdrop-blur-xl transition hover:border-[#b85cff]/50">
              <button onClick={() => setActive(active === index ? -1 : index)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-black text-white">
                {q}
                <ChevronDown className={`shrink-0 transition ${active === index ? 'rotate-180 text-[#f6b35a]' : 'text-white/45'}`} />
              </button>
              <motion.div initial={false} animate={{ height: active === index ? 'auto' : 0, opacity: active === index ? 1 : 0 }} transition={{ duration: 0.28 }} className="overflow-hidden">
                <p className="px-5 pb-5 leading-7 text-white/62">{a}</p>
              </motion.div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function FinalCTA() {
  return (
    <section className="relative z-10 px-5 py-20 sm:px-8">
      <Reveal>
        <div className="final-field">
          <Sparkles className="mx-auto mb-5 text-[#f6b35a]" size={36} />
          <h2 className="mx-auto max-w-3xl text-4xl font-black tracking-tight text-white sm:text-6xl">Build your second brain before your next big idea disappears.</h2>
          <Button className="mt-9">Start Free Today</Button>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 px-5 py-12 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.3fr_2fr]">
        <div>
          <div className="flex items-center gap-3 text-lg font-black text-white"><BrainCircuit className="text-[#b85cff]" />MemoryVault AI</div>
          <p className="mt-4 max-w-sm text-sm leading-7 text-white/52">A sci-fi knowledge-network landing page demo crafted for the Krivela Studio portfolio.</p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <FooterColumn title="Product" links={['Features', 'Evolution', 'Use Cases', 'Changelog']} />
          <FooterColumn title="Company" links={['About', 'Customers', 'Careers', 'Contact']} />
          <FooterColumn title="Social" links={['X / Twitter', 'LinkedIn', 'YouTube', 'GitHub']} />
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl text-sm text-white/42">Copyright 2026 MemoryVault AI. All rights reserved.</div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h4 className="mb-4 font-bold text-white">{title}</h4>
      <div className="space-y-3">
        {links.map((link) => <a key={link} href="#" className="block text-sm text-white/52 transition hover:text-white">{link}</a>)}
      </div>
    </div>
  );
}

function AwardApp() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#050505] text-white">
      <LivingNetwork />
      <motion.div className="fixed left-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-[#7e2cff] via-[#ff4fb8] to-[#f6b35a]" style={{ scaleX }} />
      <div className="pointer-events-none fixed inset-0 z-[1] bg-[linear-gradient(180deg,rgba(5,5,5,.02),rgba(5,5,5,.54)_64%,#050505)]" />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <SocialProof />
        <Features />
        <NetworkEvolution />
        <InteractiveUseCases />
        <HowItWorks />
        <DashboardPreview />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default AwardApp;
