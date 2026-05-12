/**
 * High-precision timer
 * Uses performance.now() for microsecond-level precision
 */
export class Timer {
  private startTime: number = 0;
  private endTime: number = 0;
  
  start(): void {
    this.startTime = performance.now();
  }
  
  stop(): number {
    this.endTime = performance.now();
    return this.endTime - this.startTime;
  }
  
  reset(): void {
    this.startTime = 0;
    this.endTime = 0;
  }
}

/**
 * Execute measurement multiple times and return statistics
 */
export function measureWithStats(
  fn: () => void,
  iterations: number
): { mean: number; stdDev: number; min: number; max: number; values: number[] } {
  const values: number[] = [];
  
  // Warm-up
  for (let i = 0; i < Math.min(5, iterations); i++) {
    fn();
  }
  
  // Formal measurement
  for (let i = 0; i < iterations; i++) {
    const start = performance.now();
    fn();
    const end = performance.now();
    values.push(end - start);
  }
  
  const sum = values.reduce((a, b) => a + b, 0);
  const mean = sum / values.length;
  const squaredDiffs = values.map(v => Math.pow(v - mean, 2));
  const variance = squaredDiffs.reduce((a, b) => a + b, 0) / values.length;
  const stdDev = Math.sqrt(variance);
  
  return {
    mean,
    stdDev,
    min: Math.min(...values),
    max: Math.max(...values),
    values,
  };
}

/**
 * Format time display
 */
export function formatTime(ms: number): string {
  if (ms < 1) {
    return `${(ms * 1000).toFixed(2)} μs`;
  } else if (ms < 1000) {
    return `${ms.toFixed(3)} ms`;
  } else {
    return `${(ms / 1000).toFixed(3)} s`;
  }
}

/**
 * Calculate speedup ratio
 */
export function calculateSpeedup(domTime: number, pretextTime: number): number {
  if (pretextTime === 0) return Infinity;
  return domTime / pretextTime;
}
