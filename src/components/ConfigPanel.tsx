import React from 'react';
import type { BenchmarkConfig, TextType, TextLength } from '../types/benchmark';
import { getTextTypeLabel, getTextLengthLabel } from '../utils/textGenerators';

interface ConfigPanelProps {
  config: BenchmarkConfig;
  onConfigChange: (config: BenchmarkConfig) => void;
  onRunBenchmark: () => void;
  onRunAllTests: () => void;
  isRunning: boolean;
}

const TEXT_TYPES: TextType[] = ['english', 'chinese', 'mixed', 'emoji', 'arabic', 'emoji-mixed'];
const TEXT_LENGTHS: TextLength[] = ['short', 'medium', 'long', 'xlong'];
const FONT_SIZES = [12, 14, 16, 18, 20, 24];
const LINE_HEIGHTS = [1.2, 1.5, 1.8, 2.0];
const ITERATIONS = [1, 10, 100, 500, 1000];

export const ConfigPanel: React.FC<ConfigPanelProps> = ({
  config,
  onConfigChange,
  onRunBenchmark,
  onRunAllTests,
  isRunning,
}) => {
  const handleChange = <K extends keyof BenchmarkConfig>(key: K, value: BenchmarkConfig[K]) => {
    onConfigChange({ ...config, [key]: value });
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 space-y-6">
      <h2 className="text-xl font-bold text-white mb-4">Test Configuration</h2>
      
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Text Type</label>
        <div className="grid grid-cols-3 gap-2">
          {TEXT_TYPES.map(type => (
            <button
              key={type}
              onClick={() => handleChange('textType', type)}
              disabled={isRunning}
              className={`px-3 py-2 rounded text-sm transition-colors ${
                config.textType === type
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {getTextTypeLabel(type)}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Text Length</label>
        <div className="grid grid-cols-2 gap-2">
          {TEXT_LENGTHS.map(length => (
            <button
              key={length}
              onClick={() => handleChange('textLength', length)}
              disabled={isRunning}
              className={`px-3 py-2 rounded text-sm transition-colors ${
                config.textLength === length
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {getTextLengthLabel(length)}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Container Width: {config.containerWidth}px
        </label>
        <input
          type="range"
          min={100}
          max={1000}
          step={50}
          value={config.containerWidth}
          onChange={e => handleChange('containerWidth', parseInt(e.target.value))}
          disabled={isRunning}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>100px</span>
          <span>1000px</span>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Line Height: {config.lineHeight}
        </label>
        <div className="flex gap-2">
          {LINE_HEIGHTS.map(lh => (
            <button
              key={lh}
              onClick={() => handleChange('lineHeight', lh)}
              disabled={isRunning}
              className={`flex-1 px-2 py-1 rounded text-sm transition-colors ${
                config.lineHeight === lh
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {lh}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Font Size: {config.fontSize}px
        </label>
        <div className="flex gap-2">
          {FONT_SIZES.map(size => (
            <button
              key={size}
              onClick={() => handleChange('fontSize', size)}
              disabled={isRunning}
              className={`flex-1 px-2 py-1 rounded text-sm transition-colors ${
                config.fontSize === size
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Iterations</label>
        <div className="flex gap-2">
          {ITERATIONS.map(iter => (
            <button
              key={iter}
              onClick={() => handleChange('iterations', iter)}
              disabled={isRunning}
              className={`flex-1 px-2 py-1 rounded text-sm transition-colors ${
                config.iterations === iter
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {iter}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <button
          onClick={onRunBenchmark}
          disabled={isRunning}
          className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white font-bold py-3 px-4 rounded-lg transition-colors"
        >
          {isRunning ? 'Running...' : 'Run Single'}
        </button>
        <button
          onClick={onRunAllTests}
          disabled={isRunning}
          className="flex-1 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 text-white font-bold py-3 px-4 rounded-lg transition-colors"
        >
          {isRunning ? 'Running...' : 'Run All Tests'}
        </button>
      </div>
    </div>
  );
};