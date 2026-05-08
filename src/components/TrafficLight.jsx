import { motion } from 'framer-motion';

export default function TrafficLight({ direction, state, x, y }) {
  return (
    <div
      className="absolute flex flex-col gap-1 p-1 rounded-md bg-gray-900/90 border border-gray-700"
      style={{ left: x, top: y, zIndex: 8 }}
    >
      <motion.div
        className={`w-4 h-4 rounded-full ${state === 'red' ? 'light-red' : 'light-off'}`}
        animate={state === 'red' ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 1, repeat: Infinity }}
      />
      <motion.div
        className={`w-4 h-4 rounded-full ${state === 'yellow' ? 'light-yellow' : 'light-off'}`}
        animate={state === 'yellow' ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 0.5, repeat: Infinity }}
      />
      <motion.div
        className={`w-4 h-4 rounded-full ${state === 'green' ? 'light-green' : 'light-off'}`}
        animate={state === 'green' ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 1, repeat: Infinity }}
      />
    </div>
  );
}
