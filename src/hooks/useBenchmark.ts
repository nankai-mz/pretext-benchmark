import { useState, useCallback } from 'react';
import type { BenchmarkConfig, BenchmarkResult, ChartDataPoint, HeatmapData, TextType } from '../types/benchmark';
import type { BenchmarkProgress } from '../utils/benchmarkEngine';
import { runSingleBenchmark, runLengthComparisonBenchmark, runTextTypeComparisonBenchmark, runWidthComparisonBenchmark, runHeatmapBenchmark } from '../utils/benchmarkEngine';

interface UseBenchmarkReturn {
  progress: BenchmarkProgress;
  singleResult: BenchmarkResult | null;
  lengthResults: ChartDataPoint[];
  textTypeResults: ChartDataPoint[];
  widthResults: ChartDataPoint[];
  heatmapResults: HeatmapData[];
  runSingle: (config: BenchmarkConfig) => void;
  runLengthComparison: (config: Omit<BenchmarkConfig, 'textLength'>) => void;
  runTextTypeComparison: (config: Omit<BenchmarkConfig, 'textType'>) => void;
  runWidthComparison: (config: Omit<BenchmarkConfig, 'containerWidth'>, widths: number[]) => void;
  runHeatmap: (config: Omit<BenchmarkConfig, 'textType' | 'containerWidth'>, types: TextType[], widths: number[]) => void;
  reset: () => void;
}

export function useBenchmark(): UseBenchmarkReturn {
  const [progress, setProgress] = useState<BenchmarkProgress>({
    phase: 'idle',
    current: 0,
    total: 0,
    message: '',
  });
  
  const [singleResult, setSingleResult] = useState<BenchmarkResult | null>(null);
  const [lengthResults, setLengthResults] = useState<ChartDataPoint[]>([]);
  const [textTypeResults, setTextTypeResults] = useState<ChartDataPoint[]>([]);
  const [widthResults, setWidthResults] = useState<ChartDataPoint[]>([]);
  const [heatmapResults, setHeatmapResults] = useState<HeatmapData[]>([]);
  
  const handleProgress = useCallback((p: BenchmarkProgress) => {
    setProgress(p);
  }, []);
  
  const runSingle = useCallback((config: BenchmarkConfig) => {
    setProgress({ phase: 'running', current: 0, total: 1, message: 'Running benchmark...' });
    setTimeout(() => {
      const result = runSingleBenchmark(config);
      setSingleResult(result);
      setProgress({ phase: 'complete', current: 1, total: 1, message: 'Complete!' });
    }, 50);
  }, []);
  
  const runLengthComparison = useCallback((config: Omit<BenchmarkConfig, 'textLength'>) => {
    setTimeout(() => {
      const results = runLengthComparisonBenchmark(config, handleProgress);
      setLengthResults(results);
    }, 50);
  }, [handleProgress]);
  
  const runTextTypeComparison = useCallback((config: Omit<BenchmarkConfig, 'textType'>) => {
    setTimeout(() => {
      const results = runTextTypeComparisonBenchmark(config, handleProgress);
      setTextTypeResults(results);
    }, 50);
  }, [handleProgress]);
  
  const runWidthComparison = useCallback((config: Omit<BenchmarkConfig, 'containerWidth'>, widths: number[]) => {
    setTimeout(() => {
      const results = runWidthComparisonBenchmark(config, widths, handleProgress);
      setWidthResults(results);
    }, 50);
  }, [handleProgress]);
  
  const runHeatmap = useCallback((
    config: Omit<BenchmarkConfig, 'textType' | 'containerWidth'>,
    types: TextType[],
    widths: number[]
  ) => {
    setTimeout(() => {
      const results = runHeatmapBenchmark(config, types, widths, handleProgress);
      setHeatmapResults(results);
    }, 50);
  }, [handleProgress]);
  
  const reset = useCallback(() => {
    setProgress({ phase: 'idle', current: 0, total: 0, message: '' });
    setSingleResult(null);
    setLengthResults([]);
    setTextTypeResults([]);
    setWidthResults([]);
    setHeatmapResults([]);
  }, []);
  
  return {
    progress,
    singleResult,
    lengthResults,
    textTypeResults,
    widthResults,
    heatmapResults,
    runSingle,
    runLengthComparison,
    runTextTypeComparison,
    runWidthComparison,
    runHeatmap,
    reset,
  };
}