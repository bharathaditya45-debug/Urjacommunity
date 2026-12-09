import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from 'chart.js';
import type { ChartOptions } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import type { SampleMonthlyEnergyPoint } from '../../types/domain';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

interface SampleConsumptionChartProps {
  data: SampleMonthlyEnergyPoint[];
}

export function SampleConsumptionChart({ data }: SampleConsumptionChartProps) {
  const chartData = {
    labels: data.map((point) => point.month),
    datasets: [
      {
        label: 'Sample Grid Consumption (kWh)',
        data: data.map((point) => point.consumptionKwh),
        backgroundColor: '#0E3B2C',
        borderRadius: 6,
        barPercentage: 0.72,
      },
      {
        label: 'Illustrative 2.5 kW Solar Output (kWh)',
        data: data.map((point) => point.illustrativeSolarKwh),
        backgroundColor: '#10B981',
        borderRadius: 6,
        barPercentage: 0.72,
      },
    ],
  };

  const options: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        align: 'start',
        labels: {
          usePointStyle: true,
          pointStyle: 'rectRounded',
          color: '#111C17',
          font: {
            family: '"Plus Jakarta Sans", sans-serif',
            size: 12,
          },
          padding: 16,
        },
      },
      tooltip: {
        backgroundColor: '#0E3B2C',
        titleFont: { family: '"Outfit", sans-serif', size: 13 },
        bodyFont: { family: '"JetBrains Mono", monospace', size: 12 },
        padding: 10,
        cornerRadius: 8,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          color: '#4B5D54',
          font: { family: '"Plus Jakarta Sans", sans-serif', size: 12 },
        },
      },
      y: {
        beginAtZero: true,
        grid: { color: '#DCE3DF' },
        ticks: {
          color: '#4B5D54',
          font: { family: '"JetBrains Mono", monospace', size: 11 },
          callback: (value) => `${value} kWh`,
        },
      },
    },
  };

  return (
    <div className="h-72 w-full">
      <Bar data={chartData} options={options} />
    </div>
  );
}
