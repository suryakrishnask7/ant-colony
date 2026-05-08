import { create } from 'zustand';
import { generateInitialChartData, generateOptimizedChartData, INTERSECTIONS } from '../mock/data';

const useStore = create((set, get) => ({
  // App state
  currentPage: 'landing', // 'landing' | 'dashboard'
  
  // Simulation state
  isRunning: false,
  isPaused: false,
  mode: 'ai', // 'manual' | 'ai'
  speed: 1, // 0.5, 1, 2, 3
  trafficDensity: 0.5,
  isNightMode: false,
  isRaining: false,
  hasEmergency: false,
  
  // ACO state
  iteration: 0,
  activeAnts: 0,
  bestRoute: [],
  pheromoneStrength: 0,
  optimizationEfficiency: 0,
  
  // Traffic signals
  signals: {
    north: 'red',
    south: 'red',
    east: 'green',
    west: 'green',
  },
  signalTimings: {
    north: { green: 30, yellow: 5, red: 35 },
    south: { green: 30, yellow: 5, red: 35 },
    east: { green: 35, yellow: 5, red: 30 },
    west: { green: 35, yellow: 5, red: 30 },
  },
  signalTimer: 0,
  signalPhase: 0, // 0: EW green, 1: EW yellow, 2: NS green, 3: NS yellow
  
  // Vehicles
  vehicles: [],
  vehicleCount: 0,
  
  // Queues per direction
  queues: { north: 0, south: 0, east: 0, west: 0 },
  
  // Analytics
  chartData: generateInitialChartData(),
  
  // Intersections (city map)
  intersections: INTERSECTIONS.map(i => ({ ...i })),
  selectedIntersection: null,
  
  // AI Insights
  currentInsightIndex: 0,
  
  // Actions
  setPage: (page) => set({ currentPage: page }),
  
  startSimulation: () => {
    set({
      isRunning: true,
      isPaused: false,
      iteration: 0,
      activeAnts: 0,
      pheromoneStrength: 0,
      optimizationEfficiency: 0,
      bestRoute: [],
      chartData: generateInitialChartData(),
      vehicleCount: 0,
    });
  },
  
  pauseSimulation: () => set(state => ({ isPaused: !state.isPaused })),
  
  stopSimulation: () => set({
    isRunning: false,
    isPaused: false,
    iteration: 0,
    activeAnts: 0,
    pheromoneStrength: 0,
    optimizationEfficiency: 0,
  }),
  
  setMode: (mode) => set({ mode }),
  setSpeed: (speed) => set({ speed }),
  setTrafficDensity: (d) => set({ trafficDensity: d }),
  toggleNightMode: () => set(s => ({ isNightMode: !s.isNightMode })),
  toggleRain: () => set(s => ({ isRaining: !s.isRaining })),
  toggleEmergency: () => set(s => ({ hasEmergency: !s.hasEmergency })),
  setSelectedIntersection: (id) => set({ selectedIntersection: id }),
  
  // Simulation tick
  tick: () => {
    const state = get();
    if (!state.isRunning || state.isPaused) return;
    
    const newIteration = state.iteration + 1;
    const factor = Math.min(newIteration / 150, 1);
    
    // ACO metrics improve over time
    const activeAnts = Math.min(50, Math.floor(10 + newIteration * 0.4));
    const pheromoneStrength = Math.min(0.99, 0.1 + factor * 0.85 + (Math.random() * 0.05));
    const efficiency = Math.min(97, Math.floor(35 + factor * 55 + (Math.random() * 6 - 3)));
    
    // Best route evolves
    const routePool = [[1,2,3,6,9],[1,4,5,6,9],[1,4,7,8,9],[1,2,5,8,9],[1,4,5,6,3]];
    const bestRoute = routePool[Math.min(Math.floor(factor * routePool.length), routePool.length - 1)];
    
    // Signal cycling
    let signalTimer = state.signalTimer + 1;
    let signalPhase = state.signalPhase;
    let signals = { ...state.signals };
    
    // Determine phase durations (ACO adjusts in AI mode)
    const baseDuration = state.mode === 'ai' ? Math.max(8, Math.floor(15 - factor * 7)) : 15;
    const yellowDuration = 3;
    
    if (signalTimer >= baseDuration) {
      signalTimer = 0;
      signalPhase = (signalPhase + 1) % 4;
    }
    
    switch (signalPhase) {
      case 0: signals = { north: 'red', south: 'red', east: 'green', west: 'green' }; break;
      case 1: signals = { north: 'red', south: 'red', east: 'yellow', west: 'yellow' }; break;
      case 2: signals = { north: 'green', south: 'green', east: 'red', west: 'red' }; break;
      case 3: signals = { north: 'yellow', south: 'yellow', east: 'red', west: 'red' }; break;
    }
    
    // Queues
    const density = state.trafficDensity;
    const rainFactor = state.isRaining ? 1.3 : 1;
    const queues = {
      north: Math.max(0, signals.north === 'red' 
        ? Math.min(15, state.queues.north + Math.floor(Math.random() * 3 * density * rainFactor))
        : state.queues.north - Math.floor(Math.random() * 3 + 1)),
      south: Math.max(0, signals.south === 'red' 
        ? Math.min(15, state.queues.south + Math.floor(Math.random() * 3 * density * rainFactor))
        : state.queues.south - Math.floor(Math.random() * 3 + 1)),
      east: Math.max(0, signals.east === 'red' 
        ? Math.min(15, state.queues.east + Math.floor(Math.random() * 3 * density * rainFactor))
        : state.queues.east - Math.floor(Math.random() * 3 + 1)),
      west: Math.max(0, signals.west === 'red' 
        ? Math.min(15, state.queues.west + Math.floor(Math.random() * 3 * density * rainFactor))
        : state.queues.west - Math.floor(Math.random() * 3 + 1)),
    };
    
    // Chart data
    const newDataPoint = generateOptimizedChartData(newIteration);
    const chartData = [...state.chartData.slice(-19), newDataPoint];
    
    // Update intersection congestion
    const intersections = state.intersections.map(inter => ({
      ...inter,
      congestion: Math.max(0.05, inter.congestion + (Math.random() * 0.1 - 0.05 - factor * 0.02)),
    }));
    
    // Vehicle count
    const vehicleCount = state.vehicleCount + Math.floor(Math.random() * 3 + 1);
    
    // Signal timings update for AI mode
    const signalTimings = state.mode === 'ai' ? {
      north: { green: Math.floor(30 + factor * 10), yellow: 5, red: Math.floor(35 - factor * 10) },
      south: { green: Math.floor(30 + factor * 10), yellow: 5, red: Math.floor(35 - factor * 10) },
      east: { green: Math.floor(35 - factor * 5), yellow: 5, red: Math.floor(30 + factor * 5) },
      west: { green: Math.floor(35 - factor * 5), yellow: 5, red: Math.floor(30 + factor * 5) },
    } : state.signalTimings;
    
    set({
      iteration: newIteration,
      activeAnts,
      bestRoute,
      pheromoneStrength,
      optimizationEfficiency: efficiency,
      signals,
      signalTimer,
      signalPhase,
      queues,
      chartData,
      intersections,
      vehicleCount,
      signalTimings,
    });
  },
  
  advanceInsight: () => set(s => ({
    currentInsightIndex: (s.currentInsightIndex + 1) % 14,
  })),
}));

export default useStore;
