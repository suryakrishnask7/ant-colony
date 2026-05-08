import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Radio, Clock } from 'lucide-react';
import useStore from '../store/useStore';
import TrafficIntersection from '../components/TrafficIntersection';
import ACOPanel from '../components/ACOPanel';
import AnalyticsPanel from '../components/AnalyticsPanel';
import SignalControlPanel from '../components/SignalControlPanel';
import AIInsightsPanel from '../components/AIInsightsPanel';
import SmartCityMap from '../components/SmartCityMap';
import IntersectionModal from '../components/IntersectionModal';
import StatsBar from '../components/StatsBar';

function RainOverlay() {
  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {Array.from({ length: 80 }, (_, i) => (
        <motion.div
          key={i}
          className="absolute w-px bg-blue-300/20"
          style={{
            left: `${Math.random() * 100}%`,
            top: '-10px',
            height: Math.random() * 20 + 10,
          }}
          animate={{ y: [0, window.innerHeight + 20] }}
          transition={{
            duration: Math.random() * 0.5 + 0.3,
            delay: Math.random() * 2,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}

export default function Dashboard() {
  const setPage = useStore(s => s.setPage);
  const isRunning = useStore(s => s.isRunning);
  const isPaused = useStore(s => s.isPaused);
  const speed = useStore(s => s.speed);
  const tick = useStore(s => s.tick);
  const isRaining = useStore(s => s.isRaining);
  const isNightMode = useStore(s => s.isNightMode);

  const [currentTime, setCurrentTime] = useState(new Date());

  // Simulation loop
  useEffect(() => {
    if (!isRunning || isPaused) return;
    const interval = setInterval(() => {
      tick();
    }, 500 / speed);
    return () => clearInterval(interval);
  }, [isRunning, isPaused, speed, tick]);

  // Clock
  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`min-h-screen ${isNightMode ? 'bg-[#040608]' : 'gradient-bg'} grid-pattern`}>
      {isRaining && <RainOverlay />}

      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-glass-border" style={{ background: 'rgba(10,14,23,0.9)', backdropFilter: 'blur(20px)' }}>
        <div className="max-w-[1600px] mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setPage('landing')}
              className="p-2 rounded-lg bg-dark-800/60 border border-glass-border text-gray-400 hover:text-neon-cyan cursor-pointer transition-colors"
            >
              <ArrowLeft size={16} />
            </motion.button>
            <div>
              <h1 className="font-display text-sm md:text-base font-bold text-white tracking-wider">
                TRAFFIC<span className="text-neon-cyan">CONTROL</span>
              </h1>
              <p className="text-[10px] font-mono text-gray-500">Smart Signal Optimization Dashboard</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Status indicator */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-dark-800/60 border border-glass-border">
              <Radio size={12} className={isRunning && !isPaused ? 'text-neon-green animate-pulse' : 'text-gray-600'} />
              <span className="text-[10px] font-mono text-gray-400">
                {isRunning ? (isPaused ? 'PAUSED' : 'SIMULATING') : 'STANDBY'}
              </span>
            </div>

            {/* Clock */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-dark-800/60 border border-glass-border">
              <Clock size={12} className="text-neon-cyan/50" />
              <span className="text-[11px] font-mono text-gray-400">
                {currentTime.toLocaleTimeString()}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto px-4 py-6 space-y-6">
        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <StatsBar />
        </motion.div>

        {/* Top row: Intersection + ACO + Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Intersection */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <TrafficIntersection />
          </motion.div>

          {/* ACO Panel */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <ACOPanel />
          </motion.div>

          {/* Control Panel */}
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <SignalControlPanel />
          </motion.div>
        </div>

        {/* Analytics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <AnalyticsPanel />
        </motion.div>

        {/* Bottom row: City Map + AI Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <SmartCityMap />
          </motion.div>

          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <AIInsightsPanel />
          </motion.div>
        </div>
      </main>

      {/* Intersection Modal */}
      <IntersectionModal />

      {/* Footer */}
      <footer className="border-t border-glass-border py-4 mt-8">
        <div className="max-w-[1600px] mx-auto px-4 flex items-center justify-between">
          <span className="text-[10px] font-mono text-gray-600">
            Smart Traffic Signal Optimization v1.0
          </span>
          <span className="text-[10px] font-mono text-gray-600">
            Powered by Ant Colony Optimization
          </span>
        </div>
      </footer>
    </div>
  );
}
