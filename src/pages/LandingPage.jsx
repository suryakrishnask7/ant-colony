import { motion } from 'framer-motion';
import { useCallback, useEffect, useMemo } from 'react';
import { Activity, Cpu, Network, Zap, ChevronDown } from 'lucide-react';
import useStore from '../store/useStore';

function Particle({ delay, x, duration }) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        left: `${x}%`,
        bottom: '-10px',
        width: Math.random() * 4 + 2,
        height: Math.random() * 4 + 2,
        background: ['#00f0ff', '#39ff14', '#ff006e', '#b026ff', '#ffe600'][Math.floor(Math.random() * 5)],
      }}
      animate={{
        y: [0, -window.innerHeight - 100],
        x: [0, (Math.random() - 0.5) * 200],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration: duration,
        delay: delay,
        repeat: Infinity,
        ease: 'linear',
      }}
    />
  );
}

function GridLine({ horizontal, position, delay }) {
  return (
    <motion.div
      className="absolute"
      style={horizontal
        ? { left: 0, right: 0, top: `${position}%`, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0,240,255,0.15), transparent)' }
        : { top: 0, bottom: 0, left: `${position}%`, width: '1px', background: 'linear-gradient(180deg, transparent, rgba(0,240,255,0.15), transparent)' }
      }
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0.5, 0] }}
      transition={{ duration: 4, delay, repeat: Infinity }}
    />
  );
}

function FloatingIcon({ icon: Icon, x, y, delay }) {
  return (
    <motion.div
      className="absolute"
      style={{ left: `${x}%`, top: `${y}%` }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: [0, 0.3, 0], scale: [0.5, 1, 0.5], y: [0, -30, 0] }}
      transition={{ duration: 6, delay, repeat: Infinity }}
    >
      <Icon size={24} className="text-neon-cyan/30" />
    </motion.div>
  );
}

export default function LandingPage() {
  const setPage = useStore(s => s.setPage);
  const startSimulation = useStore(s => s.startSimulation);

  const particles = useMemo(() =>
    Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 8,
      duration: Math.random() * 6 + 6,
    })), []);

  const handleStart = useCallback(() => {
    startSimulation();
    setPage('dashboard');
  }, [startSimulation, setPage]);

  return (
    <div className="relative min-h-screen overflow-hidden gradient-bg grid-pattern">
      {/* Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map(p => (
          <Particle key={p.id} x={p.x} delay={p.delay} duration={p.duration} />
        ))}
      </div>

      {/* Animated grid lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[15, 30, 50, 70, 85].map((pos, i) => (
          <GridLine key={`h-${i}`} horizontal position={pos} delay={i * 0.8} />
        ))}
        {[10, 25, 40, 60, 75, 90].map((pos, i) => (
          <GridLine key={`v-${i}`} horizontal={false} position={pos} delay={i * 0.6} />
        ))}
      </div>

      {/* Floating icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <FloatingIcon icon={Activity} x={10} y={20} delay={0} />
        <FloatingIcon icon={Cpu} x={80} y={15} delay={1.5} />
        <FloatingIcon icon={Network} x={20} y={70} delay={3} />
        <FloatingIcon icon={Zap} x={75} y={65} delay={4.5} />
        <FloatingIcon icon={Activity} x={50} y={30} delay={2} />
        <FloatingIcon icon={Cpu} x={35} y={80} delay={5} />
      </div>

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,240,255,0.08) 0%, transparent 70%)' }} />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan text-sm font-mono">
            <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
            AI-Powered Traffic Management System
          </div>
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-center leading-tight mb-6 max-w-5xl"
        >
          <span className="text-white">Smart Traffic</span>
          <br />
          <span className="bg-gradient-to-r from-neon-cyan via-neon-green to-neon-cyan bg-clip-text text-transparent">
            Signal Optimization
          </span>
          <br />
          <span className="text-white text-3xl md:text-4xl lg:text-5xl">using</span>
          <br />
          <span className="bg-gradient-to-r from-neon-purple via-neon-pink to-neon-orange bg-clip-text text-transparent">
            Ant Colony Optimization
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-lg md:text-xl text-gray-400 text-center max-w-2xl mb-12 leading-relaxed"
        >
          Experience next-generation adaptive traffic control powered by swarm intelligence.
          Watch AI ant agents optimize signal timings in real-time to reduce congestion and improve urban mobility.
        </motion.p>

        {/* CTA Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(0,240,255,0.4)' }}
          whileTap={{ scale: 0.95 }}
          onClick={handleStart}
          id="start-simulation-btn"
          className="relative px-10 py-4 rounded-xl font-display font-semibold text-lg tracking-wider text-dark-900 overflow-hidden cursor-pointer"
          style={{ background: 'linear-gradient(135deg, #00f0ff, #39ff14)' }}
        >
          <span className="relative z-10 flex items-center gap-3">
            <Zap size={20} />
            START SIMULATION
          </span>
        </motion.button>

        {/* Feature cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 max-w-4xl w-full"
        >
          {[
            { icon: Network, title: 'Swarm Intelligence', desc: '50 virtual ant agents explore optimal signal configurations' },
            { icon: Activity, title: 'Real-Time Analytics', desc: 'Live monitoring of congestion, flow rates, and efficiency' },
            { icon: Cpu, title: 'Adaptive Control', desc: 'Dynamic signal timing that learns and improves continuously' },
          ].map((feat, i) => (
            <motion.div
              key={feat.title}
              whileHover={{ y: -5, borderColor: 'rgba(0,240,255,0.4)' }}
              className="glass-card p-6 text-center group cursor-pointer transition-all duration-300"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-neon-cyan/10 flex items-center justify-center group-hover:bg-neon-cyan/20 transition-colors">
                <feat.icon size={24} className="text-neon-cyan" />
              </div>
              <h3 className="font-display text-sm font-semibold text-white mb-2">{feat.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          className="absolute bottom-8"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={24} className="text-neon-cyan/40" />
        </motion.div>
      </div>
    </div>
  );
}
