import React, { Component } from 'react';
import {
  InformationCircleIcon,
  RefreshIcon,
  DownloadIcon,
} from '@heroicons/react/outline';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend, Filler);


// Error Boundary for Chart rendering
class ChartErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    // Optionally log error
  }
  render() {
    if (this.state.hasError) {
      return <div className="text-red-500 text-center">Chart failed to render.</div>;
    }
    return this.props.children;
  }
}

const ChartWidget = ({
  title = 'Expense Trends',
  subtitle = 'Monthly overview',
  lastUpdated = 'Sep 29, 2025',
  dataSource = 'Internal Tracker',
  chartData,
  chartOptions,
}) => {
  // Defensive: always provide a valid datasets array
  const safeData = {
    ...chartData,
    datasets: Array.isArray(chartData?.datasets) ? chartData.datasets : [],
  };
  return (
    <ChartErrorBoundary>
      <div className="bg-white dark:bg-gray-900 rounded-lg shadow-md p-4 md:p-6 w-full max-w-xl transition-all duration-300 ease-in-out hover:shadow-lg hover:scale-[1.01] border border-gray-200 dark:border-gray-700 transform perspective-1000 hover:rotate-y-2">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">{title}</h2>
            <p className="text-sm text-gray-500 dark:text-gray-300">{subtitle}</p>
          </div>
          <div className="flex space-x-2">
            <InformationCircleIcon className="w-5 h-5 cursor-pointer hover:text-blue-500" />
            <RefreshIcon className="w-5 h-5 cursor-pointer hover:text-blue-500 animate-pulse" />
            <DownloadIcon className="w-5 h-5 cursor-pointer hover:text-blue-500" />
          </div>
        </div>

        {/* Chart */}
        <div className="overflow-x-auto animate-fade-in">
          <Line data={safeData} options={chartOptions} />
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between text-xs text-gray-400 dark:text-gray-300">
          <span>Last Updated: {lastUpdated}</span>
          <span className="italic text-gray-500 dark:text-gray-400">Source: {dataSource}</span>
          <button className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600 text-xs">
            Download
          </button>
        </div>
      </div>
    </ChartErrorBoundary>
  );
};

export default ChartWidget;
