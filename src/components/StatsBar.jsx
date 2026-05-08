import { motion } from 'framer-motion';
import { Car, Clock, Gauge, TrendingUp, Zap, Activity } from 'lucide-react';
import useStore from '../store/useStore';

export default function StatsBar() {
  const vehicleCount = useStore(s => s.vehicleCount);
  const iteration = useStore(s => s.iteration);
  const efficiency = useStore(s => s.optimizationEfficiency);
  const queues = useStore(s => s.queues);
  const isRunning = useStore(s => s.isRunning);
  const mode = useStore(s => s.mode);

  const totalQueue = queues.north + queues.south + queues.east + queues.west;
  const avgWait = isRunning ? Math.max(5, Math.floor(35 - (efficiency / 100) * 25)) : 0;

  const stats = [
    { label: 'Vehicles Processed', value: vehicleCount.toLocaleString(), icon: Car, color: '#00f0ff' },
    { label: 'Avg Wait Time', value: `${avgWait}s`, icon: Clock, color: '#ff006e' },
    { label: 'Total Queue', value: totalQueue, icon: Gauge, color: '#ff6b00' },
    { label: 'ACO Efficiency', value: `${efficiency}%`, icon: TrendingUp, color: '#39ff14' },
    { label: 'Iterations', value: iteration, icon: Zap, color: '#b026ff' },
    { label: 'Mode', value: mode === 'ai' ? 'AI (ACO)' : 'Manual', icon: Activity, color: '#ffe600' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className="glass-card glass-card-hover p-3 group cursor-default"
        >
          <div className="flex items-center gap-1.5 mb-1.5">
            <stat.icon size={12} style={{ color: stat.color }} className="group-hover:scale-110 transition-transform" />
            <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider">{stat.label}</span>
          </div>
          <motion.div
            key={String(stat.value)}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            className="text-xl font-mono font-bold"
            style={{ color: stat.color }}
          >
            {stat.value}
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
