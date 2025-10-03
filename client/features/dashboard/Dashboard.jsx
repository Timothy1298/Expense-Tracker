import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ChartWidget from '../../components/ChartWidget';
import DataTable from '../../components/DataTable';
import Card from '../../components/Card';
import AddExpenseForm from '../../components/AddExpenseForm';

import { chartData, chartOptions } from '../../components/chartData';
import axiosInstance from '../../services/axiosInstance';

const Dashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await axiosInstance.get('/dashboard');
        setDashboard(res.data);
      } catch (err) {
        setError('Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  return (
    <div className="relative min-h-screen bg-gray-100 dark:bg-gray-900 transition-all duration-300 ease-in-out">
      {/* Header (Topbar) */}
      <div className="fixed top-0 left-0 right-0 z-40">
        <Header onLogout={() => console.log('Logout')} />
      </div>

      {/* Sidebar (fixed, below header, above footer) */}
      <div
        className="fixed left-0 z-30 bg-gray-900 text-white shadow-lg transition-all duration-300 ease-in-out"
        style={{
          top: '4rem', // Header height
          bottom: '4rem', // Footer height
          width: '16rem',
          overflowY: 'auto',
        }}
      >
        <Sidebar className="h-full" />
      </div>

      {/* Main Content (margin-left for sidebar, margin-top for header, margin-bottom for footer) */}
      <main
        className="transition-all duration-300 ease-in-out"
        style={{
          marginLeft: '16rem', // Sidebar width
          marginTop: '4rem', // Header height
          marginBottom: '4rem', // Footer height
          minHeight: 'calc(100vh - 8rem)',
        }}
      >
        <div className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-in">
          {loading ? (
            <div className="col-span-3 text-center text-gray-500 dark:text-gray-300">Loading dashboard...</div>
          ) : error ? (
            <div className="col-span-3 text-center text-red-500">{error}</div>
          ) : dashboard && (
            <>
              {/* Summary Cards */}
              <Card className="bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-lg flex items-center justify-between p-4 rounded-lg">
                <div>
                  <h3 className="text-sm font-medium">Total Income</h3>
                  <p className="text-xl font-bold">Ksh {dashboard.income}</p>
                </div>
              </Card>

              <Card className="bg-gradient-to-r from-red-500 to-red-700 text-white shadow-lg flex items-center justify-between p-4 rounded-lg">
                <div>
                  <h3 className="text-sm font-medium">Total Expenses</h3>
                  <p className="text-xl font-bold">Ksh {dashboard.expenses}</p>
                </div>
              </Card>

              <Card className="bg-gradient-to-r from-green-500 to-green-700 text-white shadow-lg flex items-center justify-between p-4 rounded-lg">
                <div>
                  <h3 className="text-sm font-medium">Remaining Budget</h3>
                  <p className="text-xl font-bold">Ksh {dashboard.remainingBudget}</p>
                </div>
              </Card>

              {/* Chart Widgets */}
              <ChartWidget
                title="Monthly Expense Trends"
                subtitle="Line Chart Overview"
                chartData={dashboard.monthlyTrends || { labels: [], datasets: [] }}
                chartOptions={chartOptions}
                lastUpdated={dashboard.lastUpdated}
                dataSource="Internal Tracker"
              />

              <ChartWidget
                title="Category Distribution"
                subtitle="Pie Chart Breakdown"
                chartData={dashboard.categoryDistribution || { labels: [], datasets: [] }}
                chartOptions={chartOptions}
              />

              <ChartWidget
                title="Income vs Expense"
                subtitle="Bar Chart Comparison"
                chartData={dashboard.incomeVsExpense || { labels: [], datasets: [] }}
                chartOptions={chartOptions}
              />

              {/* Transactions Table */}
              <Card className="col-span-1 md:col-span-2 lg:col-span-3">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Recent Transactions</h3>
                <DataTable data={dashboard.transactions || []} />
              </Card>

              {/* Goal Tracker */}
              <Card className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Goal Tracker</h3>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  {(dashboard.goals || []).map((goal, idx) => (
                    <li key={idx}>{goal}</li>
                  ))}
                </ul>
              </Card>

              {/* Budget Overview */}
              <Card className="bg-gray-50 dark:bg-gray-700 rounded-md p-4 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Budget Overview</h3>
                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                  {(dashboard.budgetOverview || []).map((item, idx) => (
                    <p key={idx}>{item}</p>
                  ))}
                </div>
              </Card>
              <Card className="col-span-1 md:col-span-2 lg:col-span-3">
                <AddExpenseForm onSuccess={() => {}} />
              </Card>
            </>
          )}
        </div>
      </main>

      {/* Footer (fixed at bottom) */}
      <div className="fixed bottom-0 left-0 right-0 z-40">
        <Footer
          user={dashboard?.user || 'User'}
          systemStatus={dashboard?.systemStatus || 'Online'}
          lastSync={dashboard?.lastSync || ''}
          theme={dashboard?.theme || 'dark'}
          onToggleTheme={() => console.log('Toggle theme')}
        />
      </div>
    </div>
  );
};

export default Dashboard;