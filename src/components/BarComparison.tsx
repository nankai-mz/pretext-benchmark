import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  type ChartOptions,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import type { ChartDataPoint } from '../types/benchmark';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface BarComparisonProps {
  data: ChartDataPoint[];
  title: string;
  showSpeedup?: boolean;
}

export const BarComparison: React.FC<BarComparisonProps> = ({ data, title, showSpeedup = false }) => {
  if (data.length === 0) {
    return (
      <div className="bg-gray-800 rounded-lg p-6 text-center text-gray-400">
        <p>Run tests to see the chart</p>
      </div>
    );
  }

  const chartData = showSpeedup
    ? {
        labels: data.map(d => d.label),
        datasets: [{
          label: 'Speedup',
          data: data.map(d => d.speedup),
          backgroundColor: data.map(d =>
            d.speedup > 100 ? 'rgba(34, 197, 94, 0.8)' :
            d.speedup > 10 ? 'rgba(59, 130, 246, 0.8)' :
            'rgba(234, 179, 8, 0.8)'
          ),
          borderColor: data.map(d =>
            d.speedup > 100 ? 'rgb(34, 197, 94)' :
            d.speedup > 10 ? 'rgb(59, 130, 246)' :
            'rgb(234, 179, 8)'
          ),
          borderWidth: 2,
        }],
      }
    : {
        labels: data.map(d => d.label),
        datasets: [
          { label: 'DOM (ms)', data: data.map(d => d.domTime), backgroundColor: 'rgba(239, 68, 68, 0.7)', borderColor: 'rgb(239, 68, 68)', borderWidth: 2 },
          { label: 'Pretext (ms)', data: data.map(d => d.pretextTime), backgroundColor: 'rgba(34, 197, 94, 0.7)', borderColor: 'rgb(34, 197, 94)', borderWidth: 2 },
        ],
      };

  const options: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top', labels: { color: '#9CA3AF' } },
      title: { display: true, text: title, color: '#F3F4F6', font: { size: 16 } },
      tooltip: {
        callbacks: {
          label: (context) => {
            const value = context.raw as number;
            return showSpeedup ? `Speedup: ${value.toFixed(1)}x` : `${context.dataset.label}: ${value.toFixed(3)} ms`;
          },
        },
      },
    },
    scales: {
      x: { ticks: { color: '#9CA3AF' }, grid: { color: '#374151' } },
      y: { ticks: { color: '#9CA3AF' }, grid: { color: '#374151' }, title: { display: true, text: showSpeedup ? 'Speedup' : 'Time (ms)', color: '#9CA3AF' } },
    },
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <div className="h-80">
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
};