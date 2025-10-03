export const chartData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [
    {
      label: 'Expenses',
      data: [1200, 1500, 1000, 1800, 1600, 2000],
      fill: true,
      backgroundColor: 'rgba(59, 130, 246, 0.2)', // Tailwind blue-500 with opacity
      borderColor: 'rgba(59, 130, 246, 1)',
      tension: 0.4,
      pointHoverRadius: 6,
    },
  ],
};

export const chartOptions = {
  responsive: true,
  plugins: {
    legend: {
      display: true,
      onClick: (e, legendItem, legend) => {
        const index = legendItem.datasetIndex;
        const ci = legend.chart;
        const meta = ci.getDatasetMeta(index);
        meta.hidden = meta.hidden === null ? !ci.data.datasets[index].hidden : null;
        ci.update();
      },
    },
    tooltip: {
      enabled: true,
    },
  },
  interaction: {
    mode: 'index',
    intersect: false,
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        color: '#4B5563', // Tailwind gray-600
      },
    },
    x: {
      ticks: {
        color: '#4B5563',
      },
    },
  },
};
