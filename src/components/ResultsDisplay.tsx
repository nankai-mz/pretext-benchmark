import React from 'react';
import type { BenchmarkResult } from '../types/benchmark';
import { formatTime } from '../utils/timing';

interface ResultsDisplayProps {
  result: BenchmarkResult | null;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="bg-gray-800 rounded-lg p-6 text-center text-gray-400">
        <p>Run a test to see results here</p>
      </div>
    );
  }

  const { domMeasure, pretextMeasure, speedup } = result;

  return (
    <div className="bg-gray-800 rounded-lg p-6 space-y-6">
      <h2 className="text-xl font-bold text-white">Test Results</h2>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gray-700 rounded-lg p-4">
          <h3 className="text-sm text-gray-400 mb-2">Total Time</h3>
          <div className="space-y-2">
            <div>
              <span className="text-red-400 text-sm">DOM:</span>
              <span className="text-white font-mono ml-2">{formatTime(domMeasure.totalTime)}</span>
            </div>
            <div>
              <span className="text-green-400 text-sm">Pretext:</span>
              <span className="text-white font-mono ml-2">{formatTime(pretextMeasure.totalTime)}</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-600 to-blue-600 rounded-lg p-4 text-center">
          <h3 className="text-sm text-green-100 mb-2">Speedup</h3>
          <p className="text-4xl font-bold text-white">
            {speedup > 1000 ? '1000x+' : `${speedup.toFixed(1)}x`}
          </p>
          <p className="text-green-100 text-sm mt-1">faster</p>
        </div>

        <div className="bg-gray-700 rounded-lg p-4">
          <h3 className="text-sm text-gray-400 mb-2">Measurement</h3>
          <div className="space-y-1">
            <p className="text-white">
              Height: <span className="font-mono">{domMeasure.height.toFixed(1)}px</span>
            </p>
            <p className="text-white">
              Lines: <span className="font-mono">{domMeasure.lineCount}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-700/50 rounded-lg p-4">
          <h3 className="text-red-400 font-semibold mb-3">DOM Measurement</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Create Element:</span>
              <span className="text-white font-mono">{formatTime(domMeasure.prepareTime)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Measure Layout:</span>
              <span className="text-white font-mono">{formatTime(domMeasure.layoutTime)}</span>
            </div>
            <div className="flex justify-between border-t border-gray-600 pt-2">
              <span className="text-gray-300">Total:</span>
              <span className="text-white font-mono font-bold">{formatTime(domMeasure.totalTime)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Std Dev:</span>
              <span className="text-white font-mono">{formatTime(domMeasure.stdDev)}</span>
            </div>
          </div>
        </div>

        <div className="bg-gray-700/50 rounded-lg p-4">
          <h3 className="text-green-400 font-semibold mb-3">Pretext Measurement</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">prepare():</span>
              <span className="text-white font-mono">{formatTime(pretextMeasure.prepareTime)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">layout():</span>
              <span className="text-white font-mono">{formatTime(pretextMeasure.layoutTime)}</span>
            </div>
            <div className="flex justify-between border-t border-gray-600 pt-2">
              <span className="text-gray-300">Total:</span>
              <span className="text-white font-mono font-bold">{formatTime(pretextMeasure.totalTime)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Std Dev:</span>
              <span className="text-white font-mono">{formatTime(pretextMeasure.stdDev)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-700/30 rounded-lg p-3">
        <p className="text-xs text-gray-500">
          Config: {result.config.iterations} iterations | Width {result.config.containerWidth}px | Line Height {result.config.lineHeight} | Font {result.config.fontSize}px
        </p>
      </div>
    </div>
  );
};