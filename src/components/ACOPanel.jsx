import { motion } from 'framer-motion';
import { Bug, Route, TrendingUp, Gauge, Zap, Sparkles } from 'lucide-react';
import useStore from '../store/useStore';

function AntIcon({ delay }) {
  return (
    <motion.div
      className="absolute"
      animate={{
        x: [0, 40, 80, 120, 160],
        y: [0, -15, 5, -10, 0],
        opacity: [0, 1, 1, 1, 0],
      }}
      transition={{ duration: 3, delay, repeat: Infinity, ease: 'linear' }}
    >
      <Bug size={12} className="text-neon-green" />
    </motion.div>
  );
}

export default function ACOPanel() {
  const iteration = useStore(s => s.iteration);
  const activeAnts = useStore(s => s.activeAnts);
  const bestRoute = useStore(s => s.bestRoute);
  const pheromoneStrength = useStore(s => s.pheromoneStrength);
  const efficiency = useStore(s => s.optimizationEfficiency);
  const isRunning = useStore(s => s.isRunning);

  const stats = [
    { label: 'Iteration', value: iteration, icon: Sparkles, color: '#00f0ff' },
    { label: 'Active Ants', value: activeAnts, icon: Bug, color: '#39ff14' },
    { label: 'Pheromone', value: `${(pheromoneStrength * 100).toFixed(1)}%`, icon: Route, color: '#b026ff' },
    { label: 'Efficiency', value: `${efficiency}%`, icon: Gauge, color: '#ff6b00' },
  ];

  return (
    <div className="glass-card p-4 md:p-6">
      <div className="flex items-center gap-2 mb-5">
        <div className="w-8 h-8 rounded-lg bg-neon-green/10 flex items-center justify-center">
          <Bug size={16} className="text-neon-green" />
        </div>
        <h3 className="font-display text-sm font-semibold text-neon-green tracking-wider">
          ACO ENGINE
        </h3>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        {stats.map(stat => (
          <motion.div
            key={stat.label}
            className="p-3 rounded-xl bg-dark-800/60 border border-glass-border"
            whileHover={{ borderColor: stat.color + '44' }}
          >
            <div className="flex items-center gap-1.5 mb-1">
              <stat.icon size={12} style={{ color: stat.color }} />
              <span className="text-[10px] font-mono text-gray-500 uppercase">{stat.label}</span>
            </div>
            <motion.div
              key={String(stat.value)}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-lg font-mono font-bold"
              style={{ color: stat.color }}
            >
              {stat.value}
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Best Route */}
      <div className="mb-5">
        <div className="text-[10px] font-mono text-gray-500 uppercase mb-2 flex items-center gap-1">
          <Route size={10} /> Best Route Found
        </div>
        <div className="flex items-center gap-1 flex-wrap">
          {bestRoute.length > 0 ? bestRoute.map((node, i) => (
            <div key={i} className="flex items-center gap-1">
              <motion.div
                className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-mono font-bold border"
                style={{ borderColor: '#b026ff44', color: '#b026ff', background: 'rgba(176,38,255,0.1)' }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                {node}
              </motion.div>
              {i < bestRoute.length - 1 && (
                <motion.span
                  className="text-neon-purple/50 text-xs"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                >
                  →
                </motion.span>
              )}
            </div>
          )) : (
            <span className="text-xs text-gray-600 font-mono">Calculating...</span>
          )}
        </div>
      </div>

      {/* Ant Animation Trail */}
      <div className="relative h-8 mb-4 overflow-hidden rounded-lg bg-dark-800/40 border border-glass-border">
        <div className="absolute inset-0 flex items-center px-2">
          <div className="w-full h-px bg-neon-green/20" />
        </div>
        {isRunning && (
          <>
            <AntIcon delay={0} />
            <AntIcon delay={1} />
            <AntIcon delay={2} />
          </>
        )}
        <div className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] font-mono text-gray-600">
          ANT TRAIL
        </div>
      </div>

      {/* Efficiency bar */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] font-mono text-gray-500 flex items-center gap-1">
            <TrendingUp size={10} /> OPTIMIZATION PROGRESS
          </span>
          <span className="text-xs font-mono font-bold" style={{ color: efficiency > 80 ? '#39ff14' : efficiency > 50 ? '#ffe600' : '#ff6b00' }}>
            {efficiency}%
          </span>
        </div>
        <div className="h-2 rounded-full bg-dark-800 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              background: `linear-gradient(90deg, #ff6b00, #ffe600, #39ff14)`,
              width: `${efficiency}%`,
            }}
            animate={{ width: `${efficiency}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>
    </div>
  );
}
