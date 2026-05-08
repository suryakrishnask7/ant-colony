import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, Car, Timer, Gauge, Bug, TrendingUp, TrendingDown, BarChart3 } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import useStore from '../store/useStore';
import { useMemo } from 'react';

export default function IntersectionModal() {
  const selectedId = useStore(s => s.selectedIntersection);
  const intersections = useStore(s => s.intersections);
  const setSelectedIntersection = useStore(s => s.setSelectedIntersection);
  const mode = useStore(s => s.mode);

  const intersection = intersections.find(i => i.id === selectedId);

  const miniChartData = useMemo(() => {
    if (!intersection) return [];
    return Array.from({ length: 10 }, (_, i) => ({
      t: i,
      flow: Math.floor(Math.random() * 30 + 20 - intersection.congestion * 15),
      wait: Math.floor(intersection.congestion * 40 + Math.random() * 10),
    }));
  }, [selectedId, intersection?.congestion]);

  if (!intersection) return null;

  const congestionPct = Math.round(intersection.congestion * 100);
  const queueLength = Math.floor(intersection.congestion * 12 + Math.random() * 3);
  const waitTime = Math.floor(intersection.congestion * 45 + 5);
  const vehicleDensity = Math.floor(intersection.congestion * 50 + 10);
  const acoRecommendedGreen = mode === 'ai' ? Math.floor(35 - intersection.congestion * 10 + 5) : null;

  const congestionColor = congestionPct > 80 ? '#ff3333' : congestionPct > 60 ? '#ff6b00' : congestionPct > 40 ? '#ffe600' : '#39ff14';

  return (
    <AnimatePresence>
      {selectedId && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedIntersection(null)}
          />

          {/* Modal */}
          <motion.div
            className="relative glass-card p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.8, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 30 }}
            style={{ border: `1px solid ${congestionColor}33` }}
          >
            {/* Close */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedIntersection(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg bg-dark-800/60 border border-glass-border text-gray-400 hover:text-white cursor-pointer"
            >
              <X size={16} />
            </motion.button>

            {/* Header */}
            <div className="mb-5">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-bold" 
                  style={{ background: congestionColor + '20', color: congestionColor, border: `1px solid ${congestionColor}44` }}>
                  {intersection.id}
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-white">{intersection.name}</h3>
                  <span className="text-[10px] font-mono uppercase" style={{ color: congestionColor }}>
                    {intersection.priority} PRIORITY
                  </span>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              {[
                { label: 'Congestion', value: `${congestionPct}%`, icon: Gauge, color: congestionColor },
                { label: 'Queue Length', value: `${queueLength} cars`, icon: Car, color: '#00f0ff' },
                { label: 'Wait Time', value: `${waitTime}s`, icon: Clock, color: '#ff006e' },
                { label: 'Vehicle Density', value: `${vehicleDensity}/min`, icon: Timer, color: '#b026ff' },
              ].map(stat => (
                <div key={stat.label} className="p-3 rounded-xl bg-dark-800/60 border border-glass-border">
                  <div className="flex items-center gap-1.5 mb-1">
                    <stat.icon size={12} style={{ color: stat.color }} />
                    <span className="text-[10px] font-mono text-gray-500 uppercase">{stat.label}</span>
                  </div>
                  <div className="text-lg font-mono font-bold" style={{ color: stat.color }}>
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Signal Timings */}
            <div className="mb-5">
              <div className="text-[10px] font-mono text-gray-500 uppercase mb-2 flex items-center gap-1">
                <BarChart3 size={10} /> Signal Timings
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'Green', value: `${Math.floor(30 - intersection.congestion * 5 + 5)}s`, color: '#39ff14' },
                  { label: 'Yellow', value: '5s', color: '#ffe600' },
                  { label: 'Red', value: `${Math.floor(35 + intersection.congestion * 5 - 5)}s`, color: '#ff3333' },
                ].map(t => (
                  <div key={t.label} className="text-center p-2 rounded-lg bg-dark-800/40 border border-glass-border">
                    <div className="w-3 h-3 rounded-full mx-auto mb-1" style={{ background: t.color, boxShadow: `0 0 8px ${t.color}` }} />
                    <div className="text-xs font-mono font-bold" style={{ color: t.color }}>{t.value}</div>
                    <div className="text-[9px] text-gray-600">{t.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* ACO Recommendation */}
            {mode === 'ai' && (
              <div className="mb-5 p-3 rounded-xl border border-neon-green/20 bg-neon-green/5">
                <div className="flex items-center gap-2 mb-2">
                  <Bug size={14} className="text-neon-green" />
                  <span className="text-[11px] font-display font-semibold text-neon-green tracking-wider">ACO RECOMMENDATION</span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Increase green signal duration to <span className="text-neon-green font-bold">{acoRecommendedGreen}s</span> for 
                  optimal flow. Expected congestion reduction: <span className="text-neon-green font-bold">{Math.floor(intersection.congestion * 30)}%</span>.
                  Pheromone analysis suggests rerouting <span className="text-neon-green font-bold">{Math.floor(intersection.congestion * 20 + 5)}%</span> of 
                  traffic through adjacent intersections.
                </p>
              </div>
            )}

            {/* Mini Chart */}
            <div>
              <div className="text-[10px] font-mono text-gray-500 uppercase mb-2 flex items-center gap-1">
                <TrendingUp size={10} /> Traffic Flow (Last 10 intervals)
              </div>
              <div className="h-32 bg-dark-800/40 rounded-xl p-2 border border-glass-border">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={miniChartData}>
                    <defs>
                      <linearGradient id="modalFlowGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={congestionColor} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={congestionColor} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="t" tick={false} axisLine={false} />
                    <YAxis tick={false} axisLine={false} />
                    <Area type="monotone" dataKey="flow" stroke={congestionColor} fill="url(#modalFlowGrad)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
