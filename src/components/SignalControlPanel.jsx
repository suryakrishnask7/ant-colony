import { motion } from 'framer-motion';
import { 
  Play, Pause, Square, Zap, Gauge, AlertTriangle, 
  Moon, Sun, CloudRain, Truck, Settings, ToggleLeft, ToggleRight, 
  FastForward, Minus, Plus 
} from 'lucide-react';
import useStore from '../store/useStore';

function ControlButton({ icon: Icon, label, onClick, active, color = '#00f0ff', danger, disabled }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      disabled={disabled}
      className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
      style={{
        background: active ? color + '20' : 'rgba(15,20,32,0.6)',
        border: `1px solid ${active ? color + '55' : 'rgba(0,240,255,0.1)'}`,
        color: danger ? '#ff3333' : active ? color : '#888',
      }}
    >
      <Icon size={14} />
      {label}
    </motion.button>
  );
}

export default function SignalControlPanel() {
  const {
    isRunning, isPaused, mode, speed, trafficDensity,
    isNightMode, isRaining, hasEmergency,
    startSimulation, pauseSimulation, stopSimulation,
    setMode, setSpeed, setTrafficDensity,
    toggleNightMode, toggleRain, toggleEmergency,
    setPage,
  } = useStore();

  const speeds = [0.5, 1, 2, 3];

  return (
    <div className="glass-card p-4 md:p-6">
      <div className="flex items-center gap-2 mb-5">
        <div className="w-8 h-8 rounded-lg bg-neon-orange/10 flex items-center justify-center">
          <Settings size={16} className="text-neon-orange" />
        </div>
        <h3 className="font-display text-sm font-semibold text-neon-orange tracking-wider">
          CONTROL CENTER
        </h3>
      </div>

      {/* Simulation Controls */}
      <div className="mb-5">
        <div className="text-[10px] font-mono text-gray-500 uppercase mb-2">Simulation</div>
        <div className="flex flex-wrap gap-2">
          <ControlButton 
            icon={Play} 
            label="START" 
            onClick={() => { startSimulation(); }} 
            active={isRunning && !isPaused} 
            color="#39ff14"
            disabled={isRunning && !isPaused}
          />
          <ControlButton 
            icon={isPaused ? Play : Pause} 
            label={isPaused ? 'RESUME' : 'PAUSE'} 
            onClick={pauseSimulation} 
            active={isPaused}
            color="#ffe600"
            disabled={!isRunning}
          />
          <ControlButton 
            icon={Square} 
            label="STOP" 
            onClick={stopSimulation} 
            danger
            disabled={!isRunning}
          />
        </div>
      </div>

      {/* Mode Toggle */}
      <div className="mb-5">
        <div className="text-[10px] font-mono text-gray-500 uppercase mb-2">Control Mode</div>
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setMode('manual')}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer"
            style={{
              background: mode === 'manual' ? 'rgba(255,107,0,0.15)' : 'rgba(15,20,32,0.6)',
              border: `1px solid ${mode === 'manual' ? 'rgba(255,107,0,0.4)' : 'rgba(0,240,255,0.1)'}`,
              color: mode === 'manual' ? '#ff6b00' : '#666',
            }}
          >
            <ToggleLeft size={14} /> MANUAL
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setMode('ai')}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer"
            style={{
              background: mode === 'ai' ? 'rgba(0,240,255,0.15)' : 'rgba(15,20,32,0.6)',
              border: `1px solid ${mode === 'ai' ? 'rgba(0,240,255,0.4)' : 'rgba(0,240,255,0.1)'}`,
              color: mode === 'ai' ? '#00f0ff' : '#666',
            }}
          >
            <Zap size={14} /> AI (ACO)
          </motion.button>
        </div>
      </div>

      {/* Speed Control */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-mono text-gray-500 uppercase flex items-center gap-1">
            <FastForward size={10} /> Speed
          </span>
          <span className="text-xs font-mono text-neon-cyan">{speed}x</span>
        </div>
        <div className="flex gap-1">
          {speeds.map(s => (
            <motion.button
              key={s}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSpeed(s)}
              className="flex-1 py-1.5 rounded-md text-[11px] font-mono font-bold transition-all cursor-pointer"
              style={{
                background: speed === s ? 'rgba(0,240,255,0.2)' : 'rgba(15,20,32,0.6)',
                border: `1px solid ${speed === s ? 'rgba(0,240,255,0.4)' : 'rgba(0,240,255,0.08)'}`,
                color: speed === s ? '#00f0ff' : '#555',
              }}
            >
              {s}x
            </motion.button>
          ))}
        </div>
      </div>

      {/* Traffic Density */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-mono text-gray-500 uppercase flex items-center gap-1">
            <Gauge size={10} /> Traffic Density
          </span>
          <span className="text-xs font-mono text-neon-cyan">{Math.round(trafficDensity * 100)}%</span>
        </div>
        <div className="flex items-center gap-2">
          <motion.button whileTap={{ scale: 0.9 }} onClick={() => setTrafficDensity(Math.max(0.1, trafficDensity - 0.1))} className="p-1 rounded cursor-pointer text-gray-500 hover:text-neon-cyan">
            <Minus size={14} />
          </motion.button>
          <input
            type="range"
            min="0.1"
            max="1"
            step="0.1"
            value={trafficDensity}
            onChange={e => setTrafficDensity(parseFloat(e.target.value))}
            className="flex-1 h-1.5 bg-dark-800 rounded-full appearance-none cursor-pointer"
            style={{
              accentColor: '#00f0ff',
            }}
          />
          <motion.button whileTap={{ scale: 0.9 }} onClick={() => setTrafficDensity(Math.min(1, trafficDensity + 0.1))} className="p-1 rounded cursor-pointer text-gray-500 hover:text-neon-cyan">
            <Plus size={14} />
          </motion.button>
        </div>
      </div>

      {/* Environment & Special */}
      <div>
        <div className="text-[10px] font-mono text-gray-500 uppercase mb-2">Environment</div>
        <div className="flex flex-wrap gap-2">
          <ControlButton 
            icon={isNightMode ? Moon : Sun} 
            label={isNightMode ? 'NIGHT' : 'DAY'} 
            onClick={toggleNightMode} 
            active={isNightMode}
            color="#b026ff"
          />
          <ControlButton 
            icon={CloudRain} 
            label="RAIN" 
            onClick={toggleRain} 
            active={isRaining}
            color="#06b6d4"
          />
          <ControlButton 
            icon={Truck} 
            label="EMERGENCY" 
            onClick={toggleEmergency} 
            active={hasEmergency}
            color="#ff3333"
          />
        </div>
      </div>
    </div>
  );
}
