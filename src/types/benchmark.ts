export interface BenchmarkConfig {
  textType: TextType;
  textLength: TextLength;
  containerWidth: number;
  lineHeight: number;
  iterations: number;
  fontFamily: string;
  fontSize: number;
}

export type TextType = 
  | 'english' 
  | 'chinese' 
  | 'mixed' 
  | 'emoji' 
  | 'arabic' 
  | 'emoji-mixed';

export type TextLength = 
  | 'short'
  | 'medium'
  | 'long'
  | 'xlong';

export interface BenchmarkResult {
  config: BenchmarkConfig;
  domMeasure: MeasurementResult;
  pretextMeasure: MeasurementResult;
  speedup: number;
  timestamp: Date;
}

export interface MeasurementResult {
  prepareTime: number;
  layoutTime: number;
  totalTime: number;
  height: number;
  lineCount: number;
  iterations: number;
  stdDev: number;
}

export interface ChartDataPoint {
  label: string;
  domTime: number;
  pretextTime: number;
  speedup: number;
}

export interface HeatmapData {
  x: string;
  y: string;
  value: number;
}