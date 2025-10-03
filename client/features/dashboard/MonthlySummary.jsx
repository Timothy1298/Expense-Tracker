import React, { useEffect, useState } from 'react';
import Card from '../../components/Card';
import ChartWidget from '../../components/ChartWidget';

const MonthlySummary = () => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchSummary = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await axiosInstance.get('/summary/monthly');
        setSummary(res.data);
      } catch (err) {
        setError('Failed to load monthly summary');
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, []);

  return (
    <div className="flex h-screen w-screen bg-gray-100 dark:bg-gray-900 transition-all duration-300 ease-in-out">
      {/* Sidebar */}
      <Sidebar />
      {/* Main Container */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header />
        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">Monthly Summary</h2>
          {loading ? (
            <div className="text-gray-500 dark:text-gray-300">Loading summary...</div>
          ) : error ? (
            <div className="text-red-500">{error}</div>
          ) : summary && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <Card>
                  <h3 className="text-lg font-semibold mb-2">Key Metrics</h3>
                  <ul className="space-y-2 text-sm">
                    {summary.metrics.map((m, idx) => (
                      <li key={idx}>{m.label}: <span className="font-bold">{m.value}</span></li>
                    ))}
                  </ul>
                </Card>
                <Card>
                  <h3 className="text-lg font-semibold mb-2">Budget Progress Overview</h3>
                  <ul className="space-y-2 text-sm">
                    {summary.budgetProgress.map((b, idx) => (
                      <li key={idx}>{b.name}: {b.percent}% {b.percent > 100 ? '⚠️' : ''}</li>
                    ))}
                  </ul>
                </Card>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <ChartWidget
                  title="Top Categories"
                  subtitle="Pie Chart"
                  chartData={summary.topCategories}
                  chartOptions={{}}
                />
                <ChartWidget
                  title="Spending Habits Comparison"
                  subtitle="Bar Chart"
                  chartData={summary.habitsChart}
                  chartOptions={{}}
                />
              </div>
            </>
          )}
        </main>
        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default MonthlySummary;
