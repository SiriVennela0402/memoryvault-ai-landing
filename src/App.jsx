import { motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  BrainCircuit,
  Building2,
  Check,
  ChevronDown,
  Clock3,
  DatabaseZap,
  Fingerprint,
  GitBranch,
  GraduationCap,
  Layers3,
  Lightbulb,
  LockKeyhole,
  Menu,
  Play,
  Search,
  Sparkles,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, Line, OrbitControls, Stars } from '@react-three/drei';
import { Suspense, useRef, useState } from 'react';

const navLinks = ['Features', 'How It Works', 'Pricing', 'FAQ'];

const logos = ['NOVA LABS', 'ATLAS EDU', 'FLOWTEAM', 'KINETIC', 'FOUNDRY'];

const features = [
  {
    icon: DatabaseZap,
    title: 'Smart Memory Capture',
    text: 'Save notes, links, files, and passing thoughts into one intelligent memory layer.',
  },
  {
    icon: BrainCircuit,
    title: 'AI Knowledge Recall',
    text: 'Ask naturally and retrieve the exact context, source, or idea you saved months ago.',
  },
  {
    icon: GitBranch,
    title: 'Auto Topic Connections',
    text: 'MemoryVault surfaces hidden links across projects, research, meetings, and classes.',
  },
  {
    icon: Clock3,
    title: 'Personal Learning Timeline',
    text: 'Watch your knowledge compound with a living timeline of what you learn and build.',
  },
  {
    icon: Users,
    title: 'Team Knowledge Spaces',
    text: 'Create shared vaults where teams preserve decisions, research, and playbooks.',
  },
  {
    icon: LockKeyhole,
    title: 'Privacy-First Storage',
    text: 'Granular permissions, encrypted storage, and exportable data keep your memories yours.',
  },
];

const benefits = [
  'Save hours every week',
  'Never lose ideas again',
  'Build a searchable personal knowledge base',
  'Learn faster with AI-powered connections',
];

const pricing = [
  {
    name: 'Starter',
    price: 'Free',
    description: 'For curious builders starting a personal vault.',
    features: ['150 memories', 'Basic AI search', 'Timeline view', 'Community support'],
  },
  {
    name: 'Pro',
    price: '$12',
    suffix: '/month',
    popular: true,
    description: 'For creators, students, and operators with serious recall needs.',
    features: ['Unlimited memories', 'Advanced AI recall', 'Auto topic maps', 'Priority support'],
  },
  {
    name: 'Team',
    price: '$29',
    suffix: '/month',
    description: 'For teams turning scattered knowledge into shared intelligence.',
    features: ['Shared vaults', 'Team permissions', 'Decision history', 'Admin analytics'],
  },
];

const testimonials = [
  {
    quote:
      'MemoryVault feels like the missing layer between my notes, bookmarks, and client ideas. It remembers the thing I almost forgot to ship.',
    name: 'Maya Chen',
    role: 'Creator and product strategist',
  },
  {
    quote:
      'I use it to connect papers, lectures, and half-finished thoughts. The recall is fast enough that studying finally feels cumulative.',
    name: 'Elliot Reyes',
    role: 'Graduate student',
  },
  {
    quote:
      'Our startup uses MemoryVault to preserve customer research and product decisions. New teammates ramp up dramatically faster.',
    name: 'Priya Shah',
    role: 'Founder, early-stage SaaS team',
  },
];

const faqs = [
  {
    q: 'What can I save inside MemoryVault AI?',
    a: 'You can save notes, links, documents, meeting summaries, research snippets, project ideas, and structured team knowledge.',
  },
  {
    q: 'Does the AI create connections automatically?',
    a: 'Yes. MemoryVault detects related concepts, sources, people, and projects so your knowledge graph grows as you work.',
  },
  {
    q: 'Is this meant for individuals or teams?',
    a: 'Both. Starter and Pro are ideal for personal knowledge, while Team adds shared spaces, permissions, and collaborative memory maps.',
  },
  {
    q: 'Can I export my data?',
    a: 'Yes. The product concept includes portable exports so your knowledge base never becomes a locked box.',
  },
  {
    q: 'Does this use paid APIs in the demo?',
    a: 'No. This landing page is a static front-end demo with coded visuals and interactions only.',
  },
];

function Section({ id, eyebrow, title, children, className = '' }) {
  return (
    <section id={id} className={`relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:py-28 ${className}`}>
      {(eyebrow || title) && (
        <Reveal className="mx-auto mb-12 max-w-3xl text-center">
          {eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-vault-cyan">{eyebrow}</p>}
          {title && <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h2>}
        </Reveal>
      )}
      {children}
    </section>
  );
}

function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function TiltCard({ children, className = '' }) {
  return (
    <motion.div
      whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      className={`glass-card ${className}`}
    >
      {children}
    </motion.div>
  );
}

function Button({ children, variant = 'primary', className = '', href = '#pricing' }) {
  const styles =
    variant === 'secondary'
      ? 'border border-white/15 bg-white/7 text-white hover:border-vault-cyan/60 hover:bg-white/12'
      : 'border border-vault-cyan/40 bg-vault-cyan text-vault-ink shadow-glow hover:bg-white';
  return (
    <motion.a
      href={href}
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition ${styles} ${className}`}
    >
      {children}
    </motion.a>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-vault-ink/70 backdrop-blur-2xl">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#" className="flex items-center gap-3 text-lg font-black tracking-tight text-white">
          <span className="grid h-9 w-9 place-items-center rounded-xl border border-vault-cyan/40 bg-vault-cyan/10 text-vault-cyan shadow-glow">
            <BrainCircuit size={19} />
          </span>
          MemoryVault AI
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase().replaceAll(' ', '-')}`} className="text-sm text-white/68 transition hover:text-white">
              {link}
            </a>
          ))}
        </div>
        <div className="hidden md:block">
          <Button className="px-4 py-2.5">Start Free</Button>
        </div>
        <button
          aria-label="Toggle navigation"
          onClick={() => setOpen((value) => !value)}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-4 mb-4 rounded-2xl border border-white/10 bg-vault-panel/95 p-4 shadow-violet md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replaceAll(' ', '-')}`}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-3 text-sm text-white/75 hover:bg-white/8 hover:text-white"
            >
              {link}
            </a>
          ))}
          <Button className="mt-3 w-full">Start Free</Button>
        </motion.div>
      )}
    </header>
  );
}

function HeroVisual() {
  return (
    <div className="relative h-[430px] overflow-hidden rounded-[2rem] border border-white/12 bg-[#0b1021]/70 shadow-violet md:h-[560px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(121,242,255,.18),transparent_34%),radial-gradient(circle_at_70%_70%,rgba(255,119,200,.14),transparent_30%)]" />
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 1.8]}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.8} />
          <pointLight position={[5, 6, 6]} intensity={25} color="#79f2ff" />
          <pointLight position={[-5, -4, 4]} intensity={18} color="#9b7cff" />
          <Stars radius={45} depth={18} count={650} factor={2.2} fade speed={0.35} />
          <KnowledgeGraph />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.4} />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute inset-x-5 bottom-5 grid gap-3 sm:grid-cols-3">
        {['Recall: launch notes', 'Linked: user research', 'Suggested: Q3 roadmap'].map((item, index) => (
          <motion.div
            key={item}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.12 }}
            className="rounded-2xl border border-white/12 bg-white/10 px-4 py-3 text-xs font-semibold text-white/78 backdrop-blur-xl"
          >
            {item}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function KnowledgeGraph() {
  const group = useRef();
  const points = [
    [-2.5, 1.3, 0],
    [-0.8, 2, -0.3],
    [1.2, 1.1, 0.4],
    [2.4, -0.6, -0.2],
    [0.4, -1.5, 0.6],
    [-1.9, -0.8, -0.4],
  ];

  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(clock.elapsedTime * 0.28) * 0.18;
      group.current.rotation.x = Math.sin(clock.elapsedTime * 0.2) * 0.08;
    }
  });

  return (
    <group ref={group}>
      {points.map((point, index) => (
        <Float key={index} speed={1.4 + index * 0.08} floatIntensity={0.4} rotationIntensity={0.25}>
          <mesh position={point}>
            <sphereGeometry args={[0.12, 32, 32]} />
            <meshStandardMaterial color={index % 2 ? '#9b7cff' : '#79f2ff'} emissive={index % 2 ? '#9b7cff' : '#79f2ff'} emissiveIntensity={1.4} />
          </mesh>
          <Html transform position={[point[0], point[1] - 0.45, point[2]]} distanceFactor={7}>
            <div className="memory-chip">
              <span>{['Research', 'Ideas', 'Meetings', 'Design', 'Tasks', 'Books'][index]}</span>
            </div>
          </Html>
        </Float>
      ))}
      {[0, 1, 2, 3, 4, 5].map((index) => (
        <Line
          key={index}
          points={[points[index], points[(index + 1) % points.length]]}
          color={index % 2 ? '#9b7cff' : '#79f2ff'}
          lineWidth={1.5}
          transparent
          opacity={0.45}
        />
      ))}
      <Float speed={1.1} floatIntensity={0.65} rotationIntensity={0.5}>
        <mesh position={[0, 0.1, 0]}>
          <icosahedronGeometry args={[0.9, 1]} />
          <meshStandardMaterial color="#141b38" roughness={0.28} metalness={0.45} emissive="#243265" emissiveIntensity={0.4} />
        </mesh>
      </Float>
    </group>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pt-32 sm:px-8 lg:pt-36">
      <div className="absolute inset-0 -z-10 bg-radialNoise" />
      <div className="absolute left-1/2 top-20 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-vault-violet/20 blur-3xl" />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_.95fr]"
      >
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/7 px-3 py-2 text-sm text-white/72 backdrop-blur-xl"
          >
            <Sparkles size={15} className="text-vault-cyan" />
            An intelligent memory layer for modern work
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="max-w-4xl text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Your AI Second Brain That Never Forgets
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg leading-8 text-white/68"
          >
            Capture ideas, connect knowledge, and recall anything instantly with an intelligent memory layer built for creators, students, and teams.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <Button>
              Start Free <ArrowRight size={17} />
            </Button>
            <Button variant="secondary" href="#dashboard-preview">
              <Play size={16} /> Watch Demo
            </Button>
          </motion.div>
          <div className="mt-9 grid max-w-xl grid-cols-3 gap-4 text-center">
            {['42k+ memories', '3.8x faster recall', '99.9% uptime'].map((stat) => (
              <div key={stat} className="rounded-2xl border border-white/10 bg-white/6 px-3 py-4 text-sm font-semibold text-white/80 backdrop-blur-xl">
                {stat}
              </div>
            ))}
          </div>
        </div>
        <HeroVisual />
      </motion.div>
    </section>
  );
}

function SocialProof() {
  return (
    <Section className="py-14 lg:py-16">
      <Reveal>
        <p className="mb-7 text-center text-sm text-white/52">Trusted by modern learners, creators, and fast-moving teams</p>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {logos.map((logo) => (
            <div key={logo} className="rounded-2xl border border-white/10 bg-white/6 px-4 py-5 text-center text-xs font-black tracking-[0.24em] text-white/45 backdrop-blur-xl">
              {logo}
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

function Features() {
  return (
    <Section id="features" eyebrow="Features" title="Everything you learn becomes instantly useful.">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <Reveal key={feature.title} delay={index * 0.04}>
              <TiltCard className="h-full p-6">
                <div className="mb-6 grid h-12 w-12 place-items-center rounded-2xl border border-vault-cyan/30 bg-vault-cyan/10 text-vault-cyan shadow-glow">
                  <Icon size={22} />
                </div>
                <h3 className="mb-3 text-xl font-bold text-white">{feature.title}</h3>
                <p className="leading-7 text-white/60">{feature.text}</p>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

function HowItWorks() {
  const steps = [
    ['Capture anything', 'Drop in notes, files, links, transcripts, research, and raw ideas from wherever work happens.'],
    ['AI connects the dots', 'MemoryVault clusters topics, detects recurring themes, and builds a living graph around your context.'],
    ['Recall it instantly', 'Search in plain language and get the right memory, source, and next best action in seconds.'],
  ];

  return (
    <Section id="how-it-works" eyebrow="How it works" title="A second brain without the maintenance ritual.">
      <div className="relative mx-auto max-w-4xl">
        <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-vault-cyan via-vault-violet to-transparent md:block" />
        <div className="space-y-6">
          {steps.map(([title, text], index) => (
            <Reveal key={title} delay={index * 0.08}>
              <div className="relative grid gap-5 rounded-3xl border border-white/10 bg-white/6 p-6 backdrop-blur-xl md:grid-cols-[72px_1fr] md:p-7">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-vault-ink text-lg font-black shadow-glow">{index + 1}</div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{title}</h3>
                  <p className="mt-2 leading-7 text-white/62">{text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

function DashboardPreview() {
  return (
    <Section id="dashboard-preview" eyebrow="Interactive Dashboard Preview" title="A coded dashboard mockup that feels like the real product.">
      <Reveal>
        <div className="dashboard-shell">
          <div className="flex flex-col gap-4 border-b border-white/10 p-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-vault-cyan">Memory Graph</p>
              <h3 className="mt-1 text-xl font-bold text-white">Creative Strategy Vault</h3>
            </div>
            <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/8 px-4 py-3 text-sm text-white/55 md:min-w-80">
              <Search size={16} />
              Search: “What did we learn from onboarding calls?”
            </div>
          </div>
          <div className="grid gap-4 p-4 lg:grid-cols-[1.1fr_.9fr]">
            <div className="rounded-3xl border border-white/10 bg-[#080b17]/70 p-5">
              <div className="relative h-72 overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_center,rgba(121,242,255,.18),transparent_35%)]">
                <svg className="absolute inset-0 h-full w-full" viewBox="0 0 520 280" role="img" aria-label="Neural memory graph">
                  <defs>
                    <linearGradient id="line" x1="0" x2="1">
                      <stop stopColor="#79f2ff" />
                      <stop offset="1" stopColor="#9b7cff" />
                    </linearGradient>
                  </defs>
                  {[
                    ['80,150', '210,70'],
                    ['210,70', '345,120'],
                    ['210,70', '265,210'],
                    ['345,120', '440,70'],
                    ['345,120', '420,210'],
                    ['80,150', '160,220'],
                    ['265,210', '420,210'],
                  ].map(([a, b]) => (
                    <line key={a + b} x1={a.split(',')[0]} y1={a.split(',')[1]} x2={b.split(',')[0]} y2={b.split(',')[1]} stroke="url(#line)" strokeWidth="2" opacity=".45" />
                  ))}
                  {[
                    [80, 150, 'Ideas'],
                    [210, 70, 'Research'],
                    [345, 120, 'Launch'],
                    [265, 210, 'Notes'],
                    [420, 210, 'Users'],
                    [160, 220, 'Tasks'],
                    [440, 70, 'Docs'],
                  ].map(([x, y, label]) => (
                    <g key={label}>
                      <circle cx={x} cy={y} r="20" fill="#111a34" stroke="#79f2ff" strokeOpacity=".7" />
                      <circle cx={x} cy={y} r="7" fill="#79f2ff" />
                      <text x={x} y={y + 38} fill="rgba(255,255,255,.65)" textAnchor="middle" fontSize="12">
                        {label}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>
            <div className="grid gap-4">
              <Panel title="Recent saved ideas" items={['Pricing objections from demo calls', 'Thread on memory retention', 'Landing page angle: never lose ideas']} />
              <Panel title="Smart suggestions" items={['Connect onboarding notes to Q2 roadmap', 'Review dormant idea from March', 'Summarize 11 research clips']} accent />
              <div className="rounded-3xl border border-white/10 bg-white/6 p-5">
                <h4 className="mb-4 font-bold text-white">Knowledge timeline</h4>
                <div className="space-y-3">
                  {['Captured article', 'Linked meeting note', 'Generated summary'].map((event) => (
                    <div key={event} className="flex items-center gap-3 text-sm text-white/62">
                      <span className="h-2 w-2 rounded-full bg-vault-cyan shadow-glow" />
                      {event}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

function Panel({ title, items, accent = false }) {
  return (
    <div className={`rounded-3xl border p-5 ${accent ? 'border-vault-violet/30 bg-vault-violet/10' : 'border-white/10 bg-white/6'}`}>
      <h4 className="mb-4 font-bold text-white">{title}</h4>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item} className="rounded-2xl border border-white/10 bg-black/14 px-4 py-3 text-sm text-white/66">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function Benefits() {
  return (
    <Section eyebrow="Benefits" title="Designed for people whose best thinking is scattered across too many places.">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit, index) => (
          <Reveal key={benefit} delay={index * 0.06}>
            <TiltCard className="p-6">
              <Zap className="mb-5 text-vault-mint" />
              <h3 className="text-xl font-bold text-white">{benefit}</h3>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Pricing() {
  return (
    <Section id="pricing" eyebrow="Pricing" title="Start free. Upgrade when your vault becomes mission-critical.">
      <div className="grid gap-5 lg:grid-cols-3">
        {pricing.map((plan, index) => (
          <Reveal key={plan.name} delay={index * 0.06}>
            <TiltCard className={`relative h-full p-7 ${plan.popular ? 'border-vault-cyan/45 shadow-glow' : ''}`}>
              {plan.popular && <div className="absolute right-5 top-5 rounded-full bg-vault-cyan px-3 py-1 text-xs font-black text-vault-ink">Most popular</div>}
              <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
              <p className="mt-3 min-h-12 text-white/58">{plan.description}</p>
              <div className="mt-7 flex items-end gap-1">
                <span className="text-5xl font-black text-white">{plan.price}</span>
                {plan.suffix && <span className="pb-2 text-white/50">{plan.suffix}</span>}
              </div>
              <Button className="mt-7 w-full">{plan.name === 'Starter' ? 'Start Free' : 'Choose Plan'}</Button>
              <div className="mt-7 space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3 text-sm text-white/65">
                    <Check size={16} className="text-vault-cyan" />
                    {feature}
                  </div>
                ))}
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Testimonials() {
  return (
    <Section eyebrow="Testimonials" title="Built for people turning knowledge into output.">
      <div className="grid gap-5 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <Reveal key={testimonial.name} delay={index * 0.06}>
            <TiltCard className="h-full p-6">
              <p className="leading-8 text-white/68">“{testimonial.quote}”</p>
              <div className="mt-7 flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-vault-cyan to-vault-violet text-sm font-black text-vault-ink">
                  {testimonial.name
                    .split(' ')
                    .map((part) => part[0])
                    .join('')}
                </div>
                <div>
                  <p className="font-bold text-white">{testimonial.name}</p>
                  <p className="text-sm text-white/50">{testimonial.role}</p>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <Section id="faq" eyebrow="FAQ" title="Questions before you start building your vault?">
      <div className="mx-auto max-w-3xl space-y-3">
        {faqs.map((item, index) => (
          <Reveal key={item.q} delay={index * 0.03}>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/6 backdrop-blur-xl">
              <button
                onClick={() => setActive(active === index ? -1 : index)}
                className="flex w-full items-center justify-between gap-4 p-5 text-left font-bold text-white"
              >
                {item.q}
                <ChevronDown className={`shrink-0 transition ${active === index ? 'rotate-180 text-vault-cyan' : 'text-white/45'}`} />
              </button>
              <motion.div
                initial={false}
                animate={{ height: active === index ? 'auto' : 0, opacity: active === index ? 1 : 0 }}
                transition={{ duration: 0.28 }}
                className="overflow-hidden"
              >
                <p className="px-5 pb-5 leading-7 text-white/62">{item.a}</p>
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
    <section className="px-5 py-20 sm:px-8">
      <Reveal>
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/12 bg-[linear-gradient(135deg,rgba(121,242,255,.16),rgba(155,124,255,.14),rgba(255,119,200,.12))] p-8 text-center shadow-violet backdrop-blur-xl sm:p-14">
          <Lightbulb className="mx-auto mb-5 text-vault-cyan" size={34} />
          <h2 className="mx-auto max-w-3xl text-3xl font-black tracking-tight text-white sm:text-5xl">
            Build your second brain before your next big idea disappears.
          </h2>
          <Button className="mt-8">Start Free Today</Button>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-12 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.3fr_2fr]">
        <div>
          <div className="flex items-center gap-3 text-lg font-black text-white">
            <BrainCircuit className="text-vault-cyan" />
            MemoryVault AI
          </div>
          <p className="mt-4 max-w-sm text-sm leading-7 text-white/52">
            A premium SaaS landing page demo crafted for the Krivela Studio portfolio.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <FooterColumn title="Product" links={['Features', 'Pricing', 'Roadmap', 'Changelog']} />
          <FooterColumn title="Company" links={['About', 'Customers', 'Careers', 'Contact']} />
          <FooterColumn title="Social" links={['X / Twitter', 'LinkedIn', 'YouTube', 'GitHub']} />
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl text-sm text-white/42">Copyright © 2026 MemoryVault AI. All rights reserved.</div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h4 className="mb-4 font-bold text-white">{title}</h4>
      <div className="space-y-3">
        {links.map((link) => (
          <a key={link} href="#" className="block text-sm text-white/52 transition hover:text-white">
            {link}
          </a>
        ))}
      </div>
    </div>
  );
}

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <div className="min-h-screen overflow-x-hidden bg-vault-ink text-white">
      <motion.div className="fixed left-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-vault-cyan via-vault-violet to-vault-pink" style={{ scaleX }} />
      <div className="fixed inset-0 -z-10 animated-bg" />
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Features />
        <HowItWorks />
        <DashboardPreview />
        <Benefits />
        <Pricing />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
