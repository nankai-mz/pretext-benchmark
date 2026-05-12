import type { MeasurementResult, BenchmarkConfig } from '../types/benchmark';
import { Timer } from './timing';
import { generateText } from './textGenerators';

// Hidden container for DOM measurements
let measureContainer: HTMLDivElement | null = null;

function ensureContainer(): HTMLDivElement {
  if (!measureContainer) {
    measureContainer = document.createElement('div');
    measureContainer.id = 'pretext-benchmark-measure-container';
    measureContainer.style.cssText = `
      position: absolute;
      visibility: hidden;
      left: -9999px;
      top: -9999px;
      pointer-events: none;
      z-index: -9999;
    `;
    document.body.appendChild(measureContainer);
  }
  return measureContainer;
}

/**
 * Measure text height using traditional DOM methods
 */
export function measureWithDOM(config: BenchmarkConfig): MeasurementResult {
  const text = generateText(config.textType, config.textLength);
  const container = ensureContainer();
  
  const prepareTimes: number[] = [];
  const layoutTimes: number[] = [];
  let height = 0;
  let lineCount = 1;
  
  for (let i = 0; i < config.iterations; i++) {
    // === Preparation phase: Create DOM element ===
    const prepareTimer = new Timer();
    prepareTimer.start();
    
    const element = document.createElement('div');
    element.style.cssText = `
      width: ${config.containerWidth}px;
      font-family: ${config.fontFamily};
      font-size: ${config.fontSize}px;
      line-height: ${config.lineHeight};
      white-space: normal;
      word-wrap: break-word;
      overflow-wrap: break-word;
    `;
    element.textContent = text;
    
    container.appendChild(element);
    const prepareTime = prepareTimer.stop();
    prepareTimes.push(prepareTime);
    
    // === Layout phase: Force reflow and read dimensions ===
    const layoutTimer = new Timer();
    layoutTimer.start();
    
    // Force synchronous layout
    void element.offsetHeight;
    
    // Read dimensions
    const rect = element.getBoundingClientRect();
    height = rect.height;
    lineCount = Math.round(height / (config.fontSize * config.lineHeight));
    
    const layoutTime = layoutTimer.stop();
    layoutTimes.push(layoutTime);
    
    // Cleanup
    container.removeChild(element);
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

/**
 * Clean up measurement container
 */
export function cleanupContainer(): void {
  if (measureContainer && measureContainer.parentNode) {
    measureContainer.parentNode.removeChild(measureContainer);
    measureContainer = null;
  }
}