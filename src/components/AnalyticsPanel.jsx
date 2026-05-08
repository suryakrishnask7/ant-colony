import { motion } from 'framer-motion';
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { BarChart3, Clock, Car, Gauge } from 'lucide-react';
import useStore from '../store/useStore';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card p-3 border border-neon-cyan/20 text-xs">
      <p className="font-mono text-gray-400 mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="font-mono font-bold" style={{ color: p.color }}>
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
};

function ChartCard({ title, icon: Icon, color, children }) {
  return (
    <motion.div
      className="glass-card p-4"
      whileHover={{ borderColor: color + '33' }}
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: color + '15' }}>
          <Icon size={13} style={{ color }} />
        </div>
        <span className="text-[11px] font-display font-semibold tracking-wider" style={{ color }}>
          {title}
        </span>
      </div>
      <div className="h-40">
        {children}
      </div>
    </motion.div>
  );
}

export default function AnalyticsPanel() {
  const chartData = useStore(s => s.chartData);

  return (
    <div className="glass-card p-4 md:p-6">
      <div className="flex items-center gap-2 mb-5">
        <div className="w-8 h-8 rounded-lg bg-neon-cyan/10 flex items-center justify-center">
          <BarChart3 size={16} className="text-neon-cyan" />
        </div>
        <h3 className="font-display text-sm font-semibold text-neon-cyan tracking-wider">
          TRAFFIC ANALYTICS
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Vehicle Count */}
        <ChartCard title="VEHICLE FLOW" icon={Car} color="#00f0ff">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="vehicleGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00f0ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,240,255,0.06)" />
              <XAxis dataKey="time" tick={{ fontSize: 9, fill: '#666' }} axisLine={false} />
              <YAxis tick={{ fontSize: 9, fill: '#666' }} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="vehicles" stroke="#00f0ff" fill="url(#vehicleGrad)" strokeWidth={2} name="Vehicles" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Waiting Time */}
        <ChartCard title="AVG WAIT TIME" icon={Clock} color="#ff006e">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,0,110,0.06)" />
              <XAxis dataKey="time" tick={{ fontSize: 9, fill: '#666' }} axisLine={false} />
              <YAxis tick={{ fontSize: 9, fill: '#666' }} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="waitTime" stroke="#ff006e" strokeWidth={2} dot={false} name="Wait (s)" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Congestion */}
        <ChartCard title="CONGESTION %" icon={Gauge} color="#ff6b00">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,107,0,0.06)" />
              <XAxis dataKey="time" tick={{ fontSize: 9, fill: '#666' }} axisLine={false} />
              <YAxis tick={{ fontSize: 9, fill: '#666' }} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="congestion" fill="#ff6b0066" stroke="#ff6b00" strokeWidth={1} radius={[2, 2, 0, 0]} name="Congestion %" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Efficiency */}
        <ChartCard title="SIGNAL EFFICIENCY" icon={BarChart3} color="#39ff14">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="effGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#39ff14" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#39ff14" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(57,255,20,0.06)" />
              <XAxis dataKey="time" tick={{ fontSize: 9, fill: '#666' }} axisLine={false} />
              <YAxis tick={{ fontSize: 9, fill: '#666' }} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="efficiency" stroke="#39ff14" fill="url(#effGrad)" strokeWidth={2} name="Efficiency %" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
