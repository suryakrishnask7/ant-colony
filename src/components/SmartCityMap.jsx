import { motion } from 'framer-motion';
import { MapPin, Bug } from 'lucide-react';
import useStore from '../store/useStore';
import { ROADS } from '../mock/data';

function CongestionColor(level) {
  if (level > 0.8) return '#ff3333';
  if (level > 0.6) return '#ff6b00';
  if (level > 0.4) return '#ffe600';
  return '#39ff14';
}

function CongestionLabel(level) {
  if (level > 0.8) return 'Critical';
  if (level > 0.6) return 'High';
  if (level > 0.4) return 'Medium';
  return 'Low';
}

export default function SmartCityMap() {
  const intersections = useStore(s => s.intersections);
  const bestRoute = useStore(s => s.bestRoute);
  const isRunning = useStore(s => s.isRunning);
  const setSelectedIntersection = useStore(s => s.setSelectedIntersection);

  const getIntersection = (id) => intersections.find(i => i.id === id);

  return (
    <div className="glass-card p-4 md:p-6">
      <div className="flex items-center gap-2 mb-5">
        <div className="w-8 h-8 rounded-lg bg-neon-cyan/10 flex items-center justify-center">
          <MapPin size={16} className="text-neon-cyan" />
        </div>
        <h3 className="font-display text-sm font-semibold text-neon-cyan tracking-wider">
          SMART CITY MAP
        </h3>
      </div>

      <div className="relative w-full overflow-hidden rounded-xl border border-glass-border" style={{ height: 520, background: '#080c14' }}>
        {/* Grid overlay */}
        <div className="absolute inset-0 grid-pattern opacity-50" />

        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 700 520">
          {/* Roads */}
          {ROADS.map((road, i) => {
            const from = getIntersection(road.from);
            const to = getIntersection(road.to);
            if (!from || !to) return null;
            const avgCongestion = (from.congestion + to.congestion) / 2;
            return (
              <g key={i}>
                {/* Road background */}
                <line
                  x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                  stroke="#1a1a2e"
                  strokeWidth={16}
                  strokeLinecap="round"
                />
                {/* Road surface */}
                <line
                  x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                  stroke="#252540"
                  strokeWidth={12}
                  strokeLinecap="round"
                />
                {/* Center line */}
                <line
                  x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth={1}
                  strokeDasharray="8,6"
                />
                {/* Congestion overlay */}
                <line
                  x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                  stroke={CongestionColor(avgCongestion)}
                  strokeWidth={12}
                  strokeLinecap="round"
                  opacity={0.15}
                />
              </g>
            );
          })}

          {/* Ant trail on best route */}
          {isRunning && bestRoute.length > 1 && bestRoute.map((nodeId, i) => {
            if (i === bestRoute.length - 1) return null;
            const from = getIntersection(nodeId);
            const to = getIntersection(bestRoute[i + 1]);
            if (!from || !to) return null;
            return (
              <motion.line
                key={`trail-${i}`}
                x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                stroke="#39ff14"
                strokeWidth={3}
                strokeDasharray="8,4"
                strokeLinecap="round"
                initial={{ strokeDashoffset: 1000 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                opacity={0.7}
              />
            );
          })}

          {/* Ant agents on best route */}
          {isRunning && bestRoute.length > 1 && [0, 1, 2].map(antIdx => {
            const pathPoints = bestRoute.map(id => getIntersection(id)).filter(Boolean);
            if (pathPoints.length < 2) return null;
            return (
              <motion.g
                key={`ant-${antIdx}`}
                animate={{
                  x: pathPoints.map(p => p.x),
                  y: pathPoints.map(p => p.y),
                }}
                transition={{
                  duration: 4,
                  delay: antIdx * 1.3,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                <circle r={4} fill="#39ff14" opacity={0.8} />
                <circle r={8} fill="#39ff14" opacity={0.2} />
              </motion.g>
            );
          })}

          {/* Intersections */}
          {intersections.map((inter) => {
            const color = CongestionColor(inter.congestion);
            const isOnRoute = bestRoute.includes(inter.id);
            return (
              <g key={inter.id}>
                {/* Pulse ring */}
                <motion.circle
                  cx={inter.x} cy={inter.y} r={20}
                  fill="none"
                  stroke={color}
                  strokeWidth={1}
                  animate={{ r: [18, 28, 18], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, delay: inter.id * 0.3 }}
                />
                {/* Main circle */}
                <motion.circle
                  cx={inter.x} cy={inter.y} r={16}
                  fill={`${color}22`}
                  stroke={isOnRoute ? '#39ff14' : color}
                  strokeWidth={isOnRoute ? 2.5 : 1.5}
                  className="cursor-pointer"
                  whileHover={{ r: 20 }}
                  onClick={() => setSelectedIntersection(inter.id)}
                />
                {/* ID label */}
                <text
                  x={inter.x} y={inter.y + 1}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="white"
                  fontSize={10}
                  fontFamily="'Orbitron', monospace"
                  fontWeight="bold"
                  className="pointer-events-none"
                >
                  {inter.id}
                </text>
                {/* Name label */}
                <text
                  x={inter.x} y={inter.y + 32}
                  textAnchor="middle"
                  fill="#888"
                  fontSize={7}
                  fontFamily="'Inter', sans-serif"
                  className="pointer-events-none"
                >
                  {inter.name.split(' & ')[0]}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Legend */}
        <div className="absolute bottom-3 left-3 flex gap-3 text-[9px] font-mono">
          {[
            { label: 'Low', color: '#39ff14' },
            { label: 'Medium', color: '#ffe600' },
            { label: 'High', color: '#ff6b00' },
            { label: 'Critical', color: '#ff3333' },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
              <span style={{ color: item.color }}>{item.label}</span>
            </div>
          ))}
        </div>

        {/* Ant trail legend */}
        {isRunning && (
          <div className="absolute bottom-3 right-3 flex items-center gap-1 text-[9px] font-mono text-neon-green/70">
            <Bug size={10} />
            <span>ACO Optimal Route</span>
          </div>
        )}
      </div>
    </div>
  );
}
