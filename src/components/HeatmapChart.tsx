import React, { useMemo } from 'react';
import type { HeatmapData } from '../types/benchmark';

interface HeatmapChartProps {
  data: HeatmapData[];
  title: string;
}

export const HeatmapChart: React.FC<HeatmapChartProps> = ({ data, title }) => {
  const { xLabels, yLabels, matrix, maxValue, minValue } = useMemo(() => {
    const xSet = new Set<string>();
    const ySet = new Set<string>();
    data.forEach(d => { xSet.add(d.x); ySet.add(d.y); });
    const xLabels = Array.from(xSet);
    const yLabels = Array.from(ySet);
    const matrix: number[][] = yLabels.map(y =>
      xLabels.map(x => data.find(d => d.x === x && d.y === y)?.value ?? 0)
    );
    const values = data.map(d => d.value);
    return { xLabels, yLabels, matrix, maxValue: Math.max(...values), minValue: Math.min(...values) };
  }, [data]);

  const getColor = (value: number) => {
    const normalized = maxValue === minValue ? 0.5 : (value - minValue) / (maxValue - minValue);
    if (normalized > 0.7) return 'bg-green-500';
    if (normalized > 0.5) return 'bg-blue-500';
    if (normalized > 0.3) return 'bg-yellow-500';
    return 'bg-orange-500';
  };

  if (data.length === 0) {
    return (
      <div className="bg-gray-800 rounded-lg p-6 text-center text-gray-400">
        <p>Run all tests to see the heatmap</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>
      <div className="flex items-center gap-2 mb-4 text-sm">
        <span className="text-gray-400">Speedup:</span>
        {[['bg-orange-500','<10x'],['bg-yellow-500','10-50x'],['bg-blue-500','50-100x'],['bg-green-500','>100x']].map(([c,l]) => (
          <div key={l} className="flex items-center gap-1">
            <div className={`w-4 h-4 ${c} rounded`}></div>
            <span className="text-gray-400">{l}</span>
          </div>
        ))}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th className="px-3 py-2 text-gray-400 text-left text-sm"></th>
              {xLabels.map(x => (
                <th key={x} className="px-3 py-2 text-gray-400 text-center text-sm">{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {yLabels.map((y, yi) => (
              <tr key={y}>
                <td className="px-3 py-2 text-gray-300 text-sm">{y}</td>
                {xLabels.map((x, xi) => (
                  <td key={x} className="px-1 py-1">
                    <div
                      className={`${getColor(matrix[yi][xi])} rounded p-2 text-center text-xs font-mono text-white min-w-[60px]`}
                      title={`${y} @ ${x}: ${matrix[yi][xi].toFixed(1)}x`}
                    >
                      {matrix[yi][xi].toFixed(0)}x
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};