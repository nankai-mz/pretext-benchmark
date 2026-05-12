import { useState } from 'react';
import type { BenchmarkConfig } from './types/benchmark';
import { useBenchmark } from './hooks/useBenchmark';
import { ConfigPanel } from './components/ConfigPanel';
import { ResultsDisplay } from './components/ResultsDisplay';
import { LineChart } from './components/LineChart';
import { BarComparison } from './components/BarComparison';
import { HeatmapChart } from './components/HeatmapChart';
import { ReportExport } from './components/ReportExport';

const DEFAULT_CONFIG: BenchmarkConfig = {
  textType: 'mixed',
  textLength: 'medium',
  containerWidth: 300,
  lineHeight: 1.5,
  iterations: 100,
  fontFamily: 'Inter, system-ui, sans-serif',
  fontSize: 16,
};

function App() {
  const [config, setConfig] = useState<BenchmarkConfig>(DEFAULT_CONFIG);
  const [activeTab, setActiveTab] = useState<'single' | 'comparison' | 'heatmap'>('single');

  const {
    progress, singleResult, lengthResults, textTypeResults, widthResults, heatmapResults,
    runSingle, runLengthComparison, runTextTypeComparison, runWidthComparison, runHeatmap, reset,
  } = useBenchmark();

  const isRunning = progress.phase === 'running';

  const handleRunSingle = () => {
    runSingle(config);
  };

  const handleRunAllTests = () => {
    reset();
    setActiveTab('comparison');
    setTimeout(() => runLengthComparison(config), 100);
    setTimeout(() => runTextTypeComparison(config), 2000);
    setTimeout(() => runWidthComparison(config, [100, 200, 300, 500, 800]), 5000);
    setTimeout(() => runHeatmap(config, ['english', 'chinese', 'mixed', 'emoji'], [200, 300, 500, 800]), 8000);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 border-b border-gray-700 py-6">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
            Pretext Performance Benchmark
          </h1>
          <p className="text-gray-400 mt-2">
            Compare Pretext vs traditional DOM measurement performance
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <ConfigPanel
              config={config}
              onConfigChange={setConfig}
              onRunBenchmark={handleRunSingle}
              onRunAllTests={handleRunAllTests}
              isRunning={isRunning}
            />
            {isRunning && (
              <div className="mt-4 bg-gray-800 rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <div className="animate-spin h-5 w-5 border-2 border-blue-500 border-t-transparent rounded-full"></div>
                  <span className="text-gray-300">{progress.message}</span>
                </div>
                <div className="mt-2 h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 transition-all duration-300"
                    style={{ width: `${(progress.current / progress.total) * 100}%` }}
                  ></div>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="flex gap-2 bg-gray-800 p-1 rounded-lg">
              {[
                { key: 'single' as const, label: 'Single Test' },
                { key: 'comparison' as const, label: 'Comparison' },
                { key: 'heatmap' as const, label: 'Heatmap' },
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex-1 py-2 px-4 rounded-md transition-colors ${
                    activeTab === tab.key ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === 'single' && <ResultsDisplay result={singleResult} />}

            {activeTab === 'comparison' && (
              <>
                <LineChart data={lengthResults} title="Text Length vs Measurement Time" />
                <BarComparison data={textTypeResults} title="Performance by Text Type" showSpeedup />
                <BarComparison data={widthResults} title="Container Width vs Measurement Time" />
              </>
            )}

            {activeTab === 'heatmap' && (
              <HeatmapChart data={heatmapResults} title="Text Type x Container Width Performance Matrix" />
            )}

            <ReportExport
              singleResult={singleResult}
              lengthResults={lengthResults}
              textTypeResults={textTypeResults}
              widthResults={widthResults}
              heatmapResults={heatmapResults}
            />
          </div>
        </div>
      </main>

      <footer className="bg-gray-800 border-t border-gray-700 py-4 mt-8">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          <p>
            Built for <a href="https://github.com/chenglou/pretext" className="text-blue-400 hover:underline">chenglou/pretext</a>
            {' '}| MIT License
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;