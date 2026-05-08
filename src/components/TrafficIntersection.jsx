import { motion, AnimatePresence } from 'framer-motion';
import { useMemo } from 'react';
import useStore from '../store/useStore';
import TrafficLight from './TrafficLight';

function Vehicle({ x, y, direction, color, isEmergency }) {
  const size = direction === 'north' || direction === 'south' ? { w: 10, h: 18 } : { w: 18, h: 10 };
  return (
    <motion.div
      className="absolute rounded-sm"
      style={{
        left: x,
        top: y,
        width: size.w,
        height: size.h,
        background: isEmergency ? '#ff3333' : color,
        boxShadow: isEmergency
          ? '0 0 10px #ff3333, 0 0 20px rgba(255,51,51,0.5)'
          : `0 0 6px ${color}66`,
        zIndex: 5,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Headlights */}
      <div className="absolute rounded-full bg-yellow-200/80" style={{
        width: 3, height: 3,
        ...(direction === 'north' ? { top: 0, left: 2 } :
            direction === 'south' ? { bottom: 0, left: 2 } :
            direction === 'east' ? { right: 0, top: 2 } :
            { left: 0, top: 2 }),
      }} />
      <div className="absolute rounded-full bg-yellow-200/80" style={{
        width: 3, height: 3,
        ...(direction === 'north' ? { top: 0, right: 2 } :
            direction === 'south' ? { bottom: 0, right: 2 } :
            direction === 'east' ? { right: 0, bottom: 2 } :
            { left: 0, bottom: 2 }),
      }} />
      {isEmergency && (
        <motion.div
          className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-2 rounded-sm"
          animate={{ backgroundColor: ['#ff0000', '#0000ff', '#ff0000'] }}
          transition={{ duration: 0.4, repeat: Infinity }}
        />
      )}
    </motion.div>
  );
}

function QueuedVehicles({ direction, count, centerX, centerY, roadWidth }) {
  const colors = ['#3b82f6', '#ef4444', '#f59e0b', '#10b981', '#8b5cf6', '#ec4899', '#06b6d4'];
  
  const vehicles = useMemo(() => {
    const arr = [];
    for (let i = 0; i < Math.min(count, 8); i++) {
      const offset = (i + 1) * 22;
      let x, y;
      const laneOffset = 8;
      switch (direction) {
        case 'north':
          x = centerX + laneOffset;
          y = centerY + roadWidth / 2 + offset;
          break;
        case 'south':
          x = centerX - laneOffset - 10;
          y = centerY - roadWidth / 2 - offset - 18;
          break;
        case 'east':
          x = centerX - roadWidth / 2 - offset - 18;
          y = centerY + laneOffset;
          break;
        case 'west':
          x = centerX + roadWidth / 2 + offset;
          y = centerY - laneOffset - 10;
          break;
      }
      arr.push({ x, y, color: colors[i % colors.length], id: `${direction}-q-${i}` });
    }
    return arr;
  }, [count, direction, centerX, centerY, roadWidth]);
  
  return (
    <AnimatePresence>
      {vehicles.map(v => (
        <Vehicle key={v.id} x={v.x} y={v.y} direction={direction} color={v.color} />
      ))}
    </AnimatePresence>
  );
}

function MovingVehicle({ direction, centerX, centerY, roadWidth, delay, color, areaSize }) {
  const laneOffset = 8;
  let startX, startY, endX, endY;
  
  switch (direction) {
    case 'north':
      startX = centerX - laneOffset - 10;
      startY = areaSize;
      endX = startX;
      endY = -20;
      break;
    case 'south':
      startX = centerX + laneOffset;
      startY = -20;
      endX = startX;
      endY = areaSize;
      break;
    case 'east':
      startX = -20;
      startY = centerY - laneOffset - 10;
      endX = areaSize;
      endY = startY;
      break;
    case 'west':
      startX = areaSize;
      startY = centerY + laneOffset;
      endX = -20;
      endY = startY;
      break;
  }

  return (
    <motion.div
      className="absolute rounded-sm"
      style={{
        width: direction === 'north' || direction === 'south' ? 10 : 18,
        height: direction === 'north' || direction === 'south' ? 18 : 10,
        background: color,
        boxShadow: `0 0 6px ${color}66`,
        zIndex: 4,
      }}
      initial={{ x: startX, y: startY, opacity: 0 }}
      animate={{ x: endX, y: endY, opacity: [0, 1, 1, 0] }}
      transition={{
        duration: 4,
        delay,
        repeat: Infinity,
        ease: 'linear',
      }}
    />
  );
}

export default function TrafficIntersection() {
  const signals = useStore(s => s.signals);
  const queues = useStore(s => s.queues);
  const isRunning = useStore(s => s.isRunning);
  const isPaused = useStore(s => s.isPaused);
  const hasEmergency = useStore(s => s.hasEmergency);
  const isNightMode = useStore(s => s.isNightMode);
  
  const size = 400;
  const center = size / 2;
  const roadWidth = 60;
  
  const movingColors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#06b6d4', '#ec4899'];

  return (
    <div className="glass-card p-4 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-sm font-semibold text-neon-cyan tracking-wider">
          LIVE INTERSECTION
        </h3>
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${isRunning && !isPaused ? 'bg-neon-green animate-pulse' : 'bg-gray-600'}`} />
          <span className="text-xs text-gray-400 font-mono">
            {isRunning ? (isPaused ? 'PAUSED' : 'LIVE') : 'OFFLINE'}
          </span>
        </div>
      </div>
      
      <div className="relative mx-auto overflow-hidden rounded-xl" 
        style={{ 
          width: size, height: size, maxWidth: '100%',
          background: isNightMode ? '#050810' : '#0c1220',
        }}>
        
        {/* Ground / grass areas */}
        <div className="absolute inset-0">
          {/* Top-left */}
          <div className="absolute rounded-br-lg" style={{ left: 0, top: 0, width: center - roadWidth/2, height: center - roadWidth/2, background: isNightMode ? '#0a1015' : '#0f1a12', border: '1px solid rgba(57,255,20,0.08)' }} />
          {/* Top-right */}
          <div className="absolute rounded-bl-lg" style={{ right: 0, top: 0, width: center - roadWidth/2, height: center - roadWidth/2, background: isNightMode ? '#0a1015' : '#0f1a12', border: '1px solid rgba(57,255,20,0.08)' }} />
          {/* Bottom-left */}
          <div className="absolute rounded-tr-lg" style={{ left: 0, bottom: 0, width: center - roadWidth/2, height: center - roadWidth/2, background: isNightMode ? '#0a1015' : '#0f1a12', border: '1px solid rgba(57,255,20,0.08)' }} />
          {/* Bottom-right */}
          <div className="absolute rounded-tl-lg" style={{ right: 0, bottom: 0, width: center - roadWidth/2, height: center - roadWidth/2, background: isNightMode ? '#0a1015' : '#0f1a12', border: '1px solid rgba(57,255,20,0.08)' }} />
        </div>
        
        {/* Roads */}
        {/* Vertical road */}
        <div className="absolute" style={{ left: center - roadWidth/2, top: 0, width: roadWidth, height: size, background: 'linear-gradient(90deg, #1a1a2e, #252540, #1a1a2e)' }}>
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-px" style={{ borderLeft: '2px dashed rgba(255,255,255,0.15)' }} />
        </div>
        {/* Horizontal road */}
        <div className="absolute" style={{ left: 0, top: center - roadWidth/2, width: size, height: roadWidth, background: 'linear-gradient(180deg, #1a1a2e, #252540, #1a1a2e)' }}>
          {/* Center line */}
          <div className="absolute top-1/2 left-0 right-0 h-px -translate-y-px" style={{ borderTop: '2px dashed rgba(255,255,255,0.15)' }} />
        </div>
        
        {/* Intersection box */}
        <div className="absolute" style={{ left: center - roadWidth/2, top: center - roadWidth/2, width: roadWidth, height: roadWidth, background: '#252540' }}>
          {/* Crosswalk markings */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-full border border-white/10 rounded-sm" />
          </div>
        </div>
        
        {/* Traffic Lights */}
        <TrafficLight direction="north" state={signals.north} x={center - roadWidth/2 - 28} y={center - roadWidth/2 - 40} />
        <TrafficLight direction="south" state={signals.south} x={center + roadWidth/2 + 8} y={center + roadWidth/2 + 8} />
        <TrafficLight direction="east" state={signals.east} x={center + roadWidth/2 + 8} y={center - roadWidth/2 - 28} />
        <TrafficLight direction="west" state={signals.west} x={center - roadWidth/2 - 40} y={center + roadWidth/2 + 8} />
        
        {/* Queued vehicles */}
        <QueuedVehicles direction="north" count={queues.north} centerX={center} centerY={center} roadWidth={roadWidth} />
        <QueuedVehicles direction="south" count={queues.south} centerX={center} centerY={center} roadWidth={roadWidth} />
        <QueuedVehicles direction="east" count={queues.east} centerX={center} centerY={center} roadWidth={roadWidth} />
        <QueuedVehicles direction="west" count={queues.west} centerX={center} centerY={center} roadWidth={roadWidth} />
        
        {/* Moving vehicles (through traffic) */}
        {isRunning && !isPaused && (
          <>
            {signals.north === 'green' && movingColors.slice(0, 3).map((c, i) => (
              <MovingVehicle key={`mn${i}`} direction="north" centerX={center} centerY={center} roadWidth={roadWidth} delay={i * 1.5} color={c} areaSize={size} />
            ))}
            {signals.south === 'green' && movingColors.slice(2, 5).map((c, i) => (
              <MovingVehicle key={`ms${i}`} direction="south" centerX={center} centerY={center} roadWidth={roadWidth} delay={i * 1.5 + 0.5} color={c} areaSize={size} />
            ))}
            {signals.east === 'green' && movingColors.slice(1, 4).map((c, i) => (
              <MovingVehicle key={`me${i}`} direction="east" centerX={center} centerY={center} roadWidth={roadWidth} delay={i * 1.5 + 0.3} color={c} areaSize={size} />
            ))}
            {signals.west === 'green' && movingColors.slice(3, 6).map((c, i) => (
              <MovingVehicle key={`mw${i}`} direction="west" centerX={center} centerY={center} roadWidth={roadWidth} delay={i * 1.5 + 0.7} color={c} areaSize={size} />
            ))}
          </>
        )}
        
        {/* Emergency vehicle */}
        {hasEmergency && isRunning && (
          <motion.div
            className="absolute rounded-sm"
            style={{
              width: 14, height: 22,
              left: center + 8,
              zIndex: 10,
              background: '#ff0000',
              boxShadow: '0 0 15px #ff0000, 0 0 30px rgba(255,0,0,0.5)',
            }}
            animate={{ y: [size, -30] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          >
            <motion.div
              className="absolute -top-1 left-0 right-0 h-3 rounded-t-sm"
              animate={{ backgroundColor: ['#ff0000', '#0066ff', '#ff0000'] }}
              transition={{ duration: 0.3, repeat: Infinity }}
            />
          </motion.div>
        )}
        
        {/* Direction labels */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[9px] font-mono text-neon-cyan/50">N</div>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] font-mono text-neon-cyan/50">S</div>
        <div className="absolute left-2 top-1/2 -translate-y-1/2 text-[9px] font-mono text-neon-cyan/50">W</div>
        <div className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] font-mono text-neon-cyan/50">E</div>
        
        {/* Night overlay */}
        {isNightMode && (
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'rgba(0,0,0,0.3)' }} />
        )}
      </div>
      
      {/* Queue stats */}
      <div className="grid grid-cols-4 gap-2 mt-4">
        {['north', 'south', 'east', 'west'].map(dir => (
          <div key={dir} className="text-center p-2 rounded-lg bg-dark-800/50 border border-glass-border">
            <div className="text-[10px] font-mono text-gray-500 uppercase">{dir}</div>
            <div className="font-mono text-sm font-bold" style={{ 
              color: queues[dir] > 10 ? '#ff3333' : queues[dir] > 5 ? '#ffcc00' : '#39ff14' 
            }}>
              {queues[dir]}
            </div>
            <div className="text-[9px] text-gray-600">queue</div>
          </div>
        ))}
      </div>
    </div>
  );
}
