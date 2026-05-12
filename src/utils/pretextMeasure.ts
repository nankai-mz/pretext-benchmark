import { prepare, layout } from '@chenglou/pretext';
import type { MeasurementResult, BenchmarkConfig } from '../types/benchmark';
import { Timer } from './timing';
import { generateText } from './textGenerators';

/**
 * Measure text height using Pretext
 */
export function measureWithPretext(config: BenchmarkConfig): MeasurementResult {
  const text = generateText(config.textType, config.textLength);
  const font = `${config.fontSize}px ${config.fontFamily}`;
  const lineHeightPx = config.fontSize * config.lineHeight;
  
  const prepareTimes: number[] = [];
  const layoutTimes: number[] = [];
  let height = 0;
  let lineCount = 1;
  
  for (let i = 0; i < config.iterations; i++) {
    // === Preparation phase ===
    const prepareTimer = new Timer();
    prepareTimer.start();
    
    const prepared = prepare(text, font);
    
    const prepareTime = prepareTimer.stop();
    prepareTimes.push(prepareTime);
    
    // === Layout phase ===
    const layoutTimer = new Timer();
    layoutTimer.start();
    
    const result = layout(prepared, config.containerWidth, lineHeightPx);
    height = result.height;
    lineCount = result.lineCount;
    
    const layoutTime = layoutTimer.stop();
    layoutTimes.push(layoutTime);
  }
  
  const avgPrepareTime = prepareTimes.reduce((a, b) => a + b, 0) / prepareTimes.length;
  const avgLayoutTime = layoutTimes.reduce((a, b) => a + b, 0) / layoutTimes.length;
  
  const allTimes = prepareTimes.map((p, i) => p + layoutTimes[i]);
  const mean = allTimes.reduce((a, b) => a + b, 0) / allTimes.length;
  const variance = allTimes.reduce((sum, t) => sum + Math.pow(t - mean, 2), 0) / allTimes.length;
  const stdDev = Math.sqrt(variance);
  
  return {
    prepareTime: avgPrepareTime,
    layoutTime: avgLayoutTime,
    totalTime: avgPrepareTime + avgLayoutTime,
    height,
    lineCount,
    iterations: config.iterations,
    stdDev,
  };
}