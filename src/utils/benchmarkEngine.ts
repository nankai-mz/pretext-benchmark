import type { BenchmarkConfig, BenchmarkResult, ChartDataPoint, HeatmapData, TextType, TextLength } from '../types/benchmark';
import { measureWithDOM } from './domMeasure';
import { measureWithPretext } from './pretextMeasure';
import { calculateSpeedup } from './timing';
import { getTextTypeLabel, getTextLengthLabel } from './textGenerators';

export type BenchmarkProgress = {
  phase: 'idle' | 'running' | 'complete';
  current: number;
  total: number;
  message: string;
};

export type ProgressCallback = (progress: BenchmarkProgress) => void;

/**
 * Run a single benchmark test
 */
export function runSingleBenchmark(config: BenchmarkConfig): BenchmarkResult {
  const domMeasure = measureWithDOM(config);
  const pretextMeasure = measureWithPretext(config);
  
  return {
    config,
    domMeasure,
    pretextMeasure,
    speedup: calculateSpeedup(domMeasure.totalTime, pretextMeasure.totalTime),
    timestamp: new Date(),
  };
}

/**
 * Run text length comparison benchmark
 */
export function runLengthComparisonBenchmark(
  baseConfig: Omit<BenchmarkConfig, 'textLength'>,
  onProgress?: ProgressCallback
): ChartDataPoint[] {
  const lengths: TextLength[] = ['short', 'medium', 'long', 'xlong'];
  const results: ChartDataPoint[] = [];
  
  lengths.forEach((length, index) => {
    if (onProgress) {
      onProgress({
        phase: 'running',
        current: index + 1,
        total: lengths.length,
        message: `Testing ${getTextLengthLabel(length)}...`,
      });
    }
    
    const config: BenchmarkConfig = { ...baseConfig, textLength: length };
    const result = runSingleBenchmark(config);
    
    results.push({
      label: getTextLengthLabel(length),
      domTime: result.domMeasure.totalTime,
      pretextTime: result.pretextMeasure.totalTime,
      speedup: result.speedup,
    });
  });
  
  if (onProgress) {
    onProgress({ phase: 'complete', current: lengths.length, total: lengths.length, message: 'Length comparison complete!' });
  }
  
  return results;
}

/**
 * Run text type comparison benchmark
 */
export function runTextTypeComparisonBenchmark(
  baseConfig: Omit<BenchmarkConfig, 'textType'>,
  onProgress?: ProgressCallback
): ChartDataPoint[] {
  const types: TextType[] = ['english', 'chinese', 'mixed', 'emoji', 'arabic', 'emoji-mixed'];
  const results: ChartDataPoint[] = [];
  
  types.forEach((type, index) => {
    if (onProgress) {
      onProgress({ phase: 'running', current: index + 1, total: types.length, message: `Testing ${getTextTypeLabel(type)}...` });
    }
    
    const config: BenchmarkConfig = { ...baseConfig, textType: type };
    const result = runSingleBenchmark(config);
    
    results.push({
      label: getTextTypeLabel(type),
      domTime: result.domMeasure.totalTime,
      pretextTime: result.pretextMeasure.totalTime,
      speedup: result.speedup,
    });
  });
  
  if (onProgress) {
    onProgress({ phase: 'complete', current: types.length, total: types.length, message: 'Text type comparison complete!' });
  }
  
  return results;
}

/**
 * Run container width comparison benchmark
 */
export function runWidthComparisonBenchmark(
  baseConfig: Omit<BenchmarkConfig, 'containerWidth'>,
  widths: number[],
  onProgress?: ProgressCallback
): ChartDataPoint[] {
  const results: ChartDataPoint[] = [];
  
  widths.forEach((width, index) => {
    if (onProgress) {
      onProgress({ phase: 'running', current: index + 1, total: widths.length, message: `Testing width ${width}px...` });
    }
    
    const config: BenchmarkConfig = { ...baseConfig, containerWidth: width };
    const result = runSingleBenchmark(config);
    
    results.push({ label: `${width}px`, domTime: result.domMeasure.totalTime, pretextTime: result.pretextMeasure.totalTime, speedup: result.speedup });
  });
  
  if (onProgress) {
    onProgress({ phase: 'complete', current: widths.length, total: widths.length, message: 'Width comparison complete!' });
  }
  
  return results;
}

/**
 * Run heatmap benchmark (text type x container width)
 */
export function runHeatmapBenchmark(
  baseConfig: Omit<BenchmarkConfig, 'textType' | 'containerWidth'>,
  types: TextType[],
  widths: number[],
  onProgress?: ProgressCallback
): HeatmapData[] {
  const results: HeatmapData[] = [];
  const total = types.length * widths.length;
  let current = 0;
  
  types.forEach(type => {
    widths.forEach(width => {
      current++;
      if (onProgress) {
        onProgress({ phase: 'running', current, total, message: `Testing ${getTextTypeLabel(type)} @ ${width}px...` });
      }
      
      const config: BenchmarkConfig = { ...baseConfig, textType: type, containerWidth: width, iterations: 10 };
      const result = runSingleBenchmark(config);
      
      results.push({ x: `${width}px`, y: getTextTypeLabel(type), value: result.speedup });
    });
  });
  
  if (onProgress) {
    onProgress({ phase: 'complete', current: total, total, message: 'Heatmap benchmark complete!' });
  }
  
  return results;
}