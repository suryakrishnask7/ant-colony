// Mock intersection data for the smart city grid
export const INTERSECTIONS = [
  { id: 1, name: 'Main St & 1st Ave', x: 150, y: 120, congestion: 0.7, priority: 'high' },
  { id: 2, name: 'Main St & 3rd Ave', x: 350, y: 120, congestion: 0.4, priority: 'medium' },
  { id: 3, name: 'Main St & 5th Ave', x: 550, y: 120, congestion: 0.9, priority: 'critical' },
  { id: 4, name: 'Oak Rd & 1st Ave', x: 150, y: 280, congestion: 0.3, priority: 'low' },
  { id: 5, name: 'Oak Rd & 3rd Ave', x: 350, y: 280, congestion: 0.6, priority: 'medium' },
  { id: 6, name: 'Oak Rd & 5th Ave', x: 550, y: 280, congestion: 0.5, priority: 'medium' },
  { id: 7, name: 'Pine Blvd & 1st Ave', x: 150, y: 440, congestion: 0.8, priority: 'high' },
  { id: 8, name: 'Pine Blvd & 3rd Ave', x: 350, y: 440, congestion: 0.2, priority: 'low' },
  { id: 9, name: 'Pine Blvd & 5th Ave', x: 550, y: 440, congestion: 0.65, priority: 'medium' },
];

export const ROADS = [
  { from: 1, to: 2 }, { from: 2, to: 3 },
  { from: 4, to: 5 }, { from: 5, to: 6 },
  { from: 7, to: 8 }, { from: 8, to: 9 },
  { from: 1, to: 4 }, { from: 4, to: 7 },
  { from: 2, to: 5 }, { from: 5, to: 8 },
  { from: 3, to: 6 }, { from: 6, to: 9 },
];

export const AI_INSIGHTS = [
  { type: 'warning', message: 'Heavy congestion detected on North-South lane at Main St & 5th Ave' },
  { type: 'success', message: 'ACO increased green signal duration by 18 seconds on Oak Rd' },
  { type: 'info', message: 'Estimated congestion reduction: 32% after 50 iterations' },
  { type: 'warning', message: 'Peak hour traffic surge expected in 15 minutes' },
  { type: 'success', message: 'Emergency vehicle corridor cleared on Pine Blvd' },
  { type: 'info', message: 'Pheromone trail strength increased by 24% on optimal route' },
  { type: 'success', message: 'Average waiting time reduced from 45s to 28s' },
  { type: 'warning', message: 'Intersection #3 approaching capacity threshold' },
  { type: 'info', message: 'ACO colony size: 50 ants exploring 12 route combinations' },
  { type: 'success', message: 'Signal synchronization improved by 41% on Main St corridor' },
  { type: 'warning', message: 'Weather alert: Rain detected — adjusting signal timing by +15%' },
  { type: 'info', message: 'Best route fitness score improved to 0.89 (target: 0.95)' },
  { type: 'success', message: 'Night mode activated — reduced cycle times by 30%' },
  { type: 'info', message: 'Total vehicles processed: 2,847 in last hour' },
];

export const VEHICLE_COLORS = [
  '#3b82f6', '#ef4444', '#f59e0b', '#10b981', '#8b5cf6',
  '#ec4899', '#06b6d4', '#f97316', '#6366f1', '#14b8a6',
];

export function generateInitialChartData() {
  const data = [];
  for (let i = 0; i < 20; i++) {
    data.push({
      time: `${i}s`,
      vehicles: Math.floor(Math.random() * 40) + 20,
      waitTime: Math.floor(Math.random() * 30) + 15,
      congestion: Math.floor(Math.random() * 40) + 40,
      efficiency: Math.floor(Math.random() * 20) + 50,
    });
  }
  return data;
}

export function generateOptimizedChartData(iteration) {
  // As iterations increase, metrics improve
  const factor = Math.min(iteration / 100, 1);
  return {
    time: `${iteration}`,
    vehicles: Math.floor(Math.random() * 20 + 30 + factor * 20),
    waitTime: Math.max(5, Math.floor(35 - factor * 20 + (Math.random() * 8 - 4))),
    congestion: Math.max(10, Math.floor(60 - factor * 35 + (Math.random() * 10 - 5))),
    efficiency: Math.min(98, Math.floor(55 + factor * 35 + (Math.random() * 8 - 4))),
  };
}
