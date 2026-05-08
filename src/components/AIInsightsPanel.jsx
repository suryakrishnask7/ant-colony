import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle, Info, Brain, Sparkles } from 'lucide-react';
import { AI_INSIGHTS } from '../mock/data';
import useStore from '../store/useStore';

const iconMap = {
  warning: AlertTriangle,
  success: CheckCircle,
  info: Info,
};
const colorMap = {
  warning: '#ff6b00',
  success: '#39ff14',
  info: '#00f0ff',
};

export default function AIInsightsPanel() {
  const isRunning = useStore(s => s.isRunning);
  const isPaused = useStore(s => s.isPaused);
  const [insights, setInsights] = useState([AI_INSIGHTS[0], AI_INSIGHTS[1], AI_INSIGHTS[2]]);
  const [counter, setCounter] = useState(3);

  useEffect(() => {
    if (!isRunning || isPaused) return;
    const interval = setInterval(() => {
      setCounter(prev => {
        const next = (prev + 1) % AI_INSIGHTS.length;
        setInsights(curr => [AI_INSIGHTS[next], ...curr.slice(0, 4)]);
        return next;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, [isRunning, isPaused]);

  return (
    <div className="glass-card p-4 md:p-6">
      <div className="flex items-center gap-2 mb-5">
        <div className="w-8 h-8 rounded-lg bg-neon-purple/10 flex items-center justify-center">
          <Brain size={16} className="text-neon-purple" />
        </div>
        <h3 className="font-display text-sm font-semibold text-neon-purple tracking-wider">
          AI INSIGHTS
        </h3>
        {isRunning && !isPaused && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            className="ml-auto"
          >
            <Sparkles size={14} className="text-neon-purple/50" />
          </motion.div>
        )}
      </div>

      <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
        <AnimatePresence mode="popLayout">
          {insights.map((insight, i) => {
            const Icon = iconMap[insight.type];
            const color = colorMap[insight.type];
            return (
              <motion.div
                key={`${insight.message}-${i}`}
                initial={{ opacity: 0, x: -20, height: 0 }}
                animate={{ opacity: 1, x: 0, height: 'auto' }}
                exit={{ opacity: 0, x: 20, height: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-start gap-2.5 p-3 rounded-lg border transition-all"
                style={{
                  background: color + '08',
                  borderColor: color + '22',
                }}
              >
                <div className="mt-0.5 shrink-0">
                  <Icon size={14} style={{ color }} />
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">{insight.message}</p>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
