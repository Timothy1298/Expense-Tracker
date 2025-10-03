import React, { useEffect, useState } from 'react';
import Card from '../../components/Card';
import ChartWidget from '../../components/ChartWidget';
import DataTable from '../../components/DataTable';
import Button from '../../components/Button';
import Loader from '../../components/Loader';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import axiosInstance from '../../services/axiosInstance';
import { chartOptions, chartData } from '../../components/chartData';
import { FilterIcon, PrinterIcon, DownloadIcon, UserGroupIcon, TrendingUpIcon } from '@heroicons/react/outline';

const Reports = () => {
  const [reports, setReports] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [customReportName, setCustomReportName] = useState('');

  // Mock data for new features, as no API is available
  const mockFinancialSummary = {
    totalExpenses: 258000,
    totalIncome: 350000,
    netBalance: 92000,
    largestExpense: { name: 'Rent', amount: 45000, date: 'Oct 1, 2025' },
  };

  const mockTransactions = [
    { id: 1, date: 'Oct 2, 2025', payee: 'Java House', description: 'Lunch with team', category: 'Food', amount: 'Ksh 1,500' },
    { id: 2, date: 'Oct 1, 2025', payee: 'Landlord', description: 'October Rent', category: 'Housing', amount: 'Ksh 45,000' },
    { id: 3, date: 'Sep 30, 2025', payee: 'KPLC', description: 'Electricity Bill', category: 'Utilities', amount: 'Ksh 3,500' },
  ];

  const mockUncategorized = [
    { id: 4, date: 'Oct 3, 2025', payee: 'Uber', description: 'Morning commute', category: 'Uncategorized', amount: 'Ksh 500' },
  ];

  useEffect(() => {
    const fetchReports = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await axiosInstance.get('/reports');
        setReports(res.data);
      } catch (err) {
        setError('Failed to load reports');
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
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
          top: '4rem',
          bottom: '4rem',
          width: '16rem',
          overflowY: 'auto',
        }}
      >
        <Sidebar className="h-full" />
      </div>

      {/* Main Content */}
      <main
        className="transition-all duration-300 ease-in-out"
        style={{
          marginLeft: '16rem',
          marginTop: '4rem',
          marginBottom: '4rem',
          minHeight: 'calc(100vh - 8rem)',
        }}
      >
        <div className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-in">
          <h2 className="col-span-1 md:col-span-2 lg:col-span-3 text-2xl font-bold text-gray-800 dark:text-white mb-2">Reports Overview</h2>
          
          {/* Report Filtering and Customization */}
          <Card className="col-span-full">
            <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white flex items-center gap-2">
              <FilterIcon className="w-6 h-6" /> Report Filters
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Date Range</label>
                <select className="w-full border rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white">
                  <option>This Month</option>
                  <option>Last 30 Days</option>
                  <option>Last Quarter</option>
                  <option>Custom Range</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
                <select className="w-full border rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white">
                  <option>All Categories</option>
                  <option>Food</option>
                  <option>Utilities</option>
                  <option>Housing</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Account</label>
                <select className="w-full border rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white">
                  <option>All Accounts</option>
                  <option>Credit Card</option>
                  <option>M-Pesa</option>
                </select>
              </div>
              <div className="flex items-end">
                <Button variant="primary" className="w-full">Apply Filters</Button>
              </div>
            </div>
          </Card>

          {loading ? (
            <div className="col-span-full flex items-center justify-center min-h-[50vh]">
              <Loader type="spinner" theme="blue" />
            </div>
          ) : error ? (
            <div className="col-span-full text-red-500 text-center">{error}</div>
          ) : (
            <>
              {/* Financial Summary Widgets */}
              <Card className="bg-gradient-to-r from-red-500 to-red-700 text-white shadow-lg">
                <h3 className="text-lg font-medium mb-1">Total Expenses</h3>
                <p className="text-3xl font-bold">Ksh {mockFinancialSummary.totalExpenses.toLocaleString()}</p>
              </Card>

              <Card className="bg-gradient-to-r from-green-500 to-green-700 text-white shadow-lg">
                <h3 className="text-lg font-medium mb-1">Total Income</h3>
                <p className="text-3xl font-bold">Ksh {mockFinancialSummary.totalIncome.toLocaleString()}</p>
              </Card>
              
              <Card className="bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-lg">
                <h3 className="text-lg font-medium mb-1">Net Balance</h3>
                <p className="text-3xl font-bold">Ksh {mockFinancialSummary.netBalance.toLocaleString()}</p>
              </Card>

              {/* Data Visualization Charts */}
              <ChartWidget
                title="Income vs Expense"
                subtitle="Monthly Comparison"
                chartData={reports?.incomeVsExpense || chartData}
                chartOptions={chartOptions}
                className="col-span-1 md:col-span-2"
              />
              <ChartWidget
                title="Spending by Category"
                subtitle="Category Breakdown"
                chartData={reports?.categoryBreakdown || chartData}
                chartOptions={chartOptions}
              />
              <ChartWidget
                title="Monthly Expense Trends"
                subtitle="Historical Overview"
                chartData={reports?.spendingTrends || chartData}
                chartOptions={chartOptions}
                className="col-span-1 md:col-span-2"
              />
              
              {/* Detailed Transaction Tables */}
              <Card className="col-span-1 md:col-span-2 lg:col-span-3">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">All Transactions</h3>
                <DataTable data={mockTransactions} />
              </Card>

              <Card className="col-span-1">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Uncategorized Transactions</h3>
                <DataTable data={mockUncategorized} />
              </Card>
              
              {/* Report Generation and Exporting */}
              <Card className="col-span-1">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Report Actions</h3>
                <div className="flex flex-col gap-4">
                  <Button variant="secondary" onClick={() => window.print()} className="flex items-center gap-2">
                    <PrinterIcon className="w-5 h-5" /> Print Report
                  </Button>
                  <Button variant="secondary" className="flex items-center gap-2">
                    <DownloadIcon className="w-5 h-5" /> Download as PDF
                  </Button>
                  <Button variant="secondary" className="flex items-center gap-2">
                    <DownloadIcon className="w-5 h-5" /> Export as CSV
                  </Button>
                </div>
              </Card>

              {/* User-defined Custom Report Generator */}
              <Card className="col-span-1 md:col-span-2 lg:col-span-3">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Custom Report Generator</h3>
                <form
                  className="flex flex-col md:flex-row gap-4 items-end"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    // Mock API call
                    console.log(`Generating custom report: ${customReportName}`);
                    alert(`Custom report "${customReportName}" generated!`);
                    setCustomReportName('');
                  }}
                >
                  <div className="flex-1 w-full">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Report Name</label>
                    <input
                      className="w-full border rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                      placeholder="e.g., Q3 2025 Spending"
                      value={customReportName}
                      onChange={(e) => setCustomReportName(e.target.value)}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full md:w-auto flex items-center gap-2">
                    <TrendingUpIcon className="w-5 h-5" /> Generate Report
                  </Button>
                </form>
              </Card>
            </>
          )}
        </div>
      </main>

      {/* Footer (fixed at bottom) */}
      <div className="fixed bottom-0 left-0 right-0 z-40">
        <Footer />
      </div>
    </div>
  );
};

export default Reports;