import React from 'react';
import Card from '../../components/Card';
import ChartWidget from '../../components/ChartWidget';

const YearlyOverview = () => {
  // TODO: Fetch data from /api/summary/yearly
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
          <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">Yearly Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <Card>
              <h3 className="text-lg font-semibold mb-2">YTD Totals</h3>
              <ul className="space-y-2 text-sm">
                <li>Income: Ksh 600,000</li>
                <li>Expense: Ksh 420,000</li>
                <li>Net Worth: Ksh 180,000</li>
              </ul>
            </Card>
            <Card>
              <h3 className="text-lg font-semibold mb-2">Category Spending Over Time</h3>
              <ul className="space-y-2 text-sm">
                <li>Food: Ksh 120,000</li>
                <li>Transport: Ksh 40,000</li>
                <li>Entertainment: Ksh 60,000</li>
              </ul>
            </Card>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <ChartWidget
              title="Income & Expense Trends"
              subtitle="Line Chart"
              chartData={{}}
              chartOptions={{}}
            />
            <ChartWidget
              title="Net Worth Tracking"
              subtitle="Area Chart"
              chartData={{}}
              chartOptions={{}}
            />
          </div>
        </main>
        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default YearlyOverview;
