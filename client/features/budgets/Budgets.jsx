import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Loader from '../../components/Loader';
import ChartWidget from '../../components/ChartWidget';
import { chartData, chartOptions } from '../../components/chartData';
import {
  PencilIcon,
  TrashIcon,
  PlusCircleIcon,
  XCircleIcon,
  CurrencyDollarIcon,
  TrendingUpIcon,
  BellIcon,
} from '@heroicons/react/outline';
import axiosInstance from '../../services/axiosInstance';

const Budgets = () => {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', amount: '', category: '' });
  const [editId, setEditId] = useState(null);
  const [filterName, setFilterName] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  const fetchBudgets = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axiosInstance.get('/budgets', {
        params: {
          name: filterName,
          category: filterCategory,
          status: filterStatus,
        },
      });
      // Simulating spent data for demonstration
      const budgetsWithProgress = res.data.map(budget => {
        const spent = budget.amount * (Math.random() * 0.5 + 0.5); // Random spent between 50-100% of budget
        const progress = (spent / budget.amount) * 100;
        let status = 'On Track';
        if (progress >= 100) status = 'Exceeded';
        else if (progress >= 70) status = 'Nearing Limit';
        return {
          ...budget,
          spent: spent.toFixed(2),
          progress: progress,
          status,
        };
      });
      setBudgets(budgetsWithProgress);
    } catch (err) {
      setError('Failed to load budgets');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBudgets();
  }, [filterName, filterCategory, filterStatus]);

  const handleSaveBudget = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editId) {
        await axiosInstance.put(`/budgets/${editId}`, form);
        setEditId(null);
        alert('Budget updated successfully!');
      } else {
        await axiosInstance.post('/budgets', form);
        alert('Budget added successfully!');
      }
      setForm({ name: '', amount: '', category: '' });
      fetchBudgets();
    } catch {
      alert('Failed to save budget');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBudget = async (id) => {
    if (!window.confirm('Are you sure you want to delete this budget?')) return;
    setLoading(true);
    try {
      await axiosInstance.delete(`/budgets/${id}`);
      alert('Budget deleted successfully!');
      fetchBudgets();
    } catch {
      alert('Failed to delete budget');
    } finally {
      setLoading(false);
    }
  };

  const getProgressColor = (progress) => {
    if (progress >= 100) return 'bg-red-500';
    if (progress >= 70) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const totalBudget = budgets.reduce((acc, curr) => acc + parseFloat(curr.amount), 0);
  const totalSpent = budgets.reduce((acc, curr) => acc + parseFloat(curr.spent), 0);
  const totalProgress = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

  if (loading) {
    return (
      <div className="relative min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
        <Loader type="spinner" />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-gray-100 dark:bg-gray-900 transition-all duration-300 ease-in-out">
      <div className="fixed top-0 left-0 right-0 z-40">
        <Header />
      </div>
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
          <h2 className="col-span-1 md:col-span-2 lg:col-span-3 text-2xl font-bold text-gray-800 dark:text-white mb-2">Budgets</h2>

          {/* Budget Overview */}
          <Card className="col-span-1 md:col-span-2 lg:col-span-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="p-4 bg-blue-100 dark:bg-blue-900 rounded-lg">
                <CurrencyDollarIcon className="w-8 h-8 mx-auto text-blue-600 dark:text-blue-400 mb-2" />
                <h4 className="font-semibold text-blue-800 dark:text-blue-200">Total Budgeted</h4>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">Ksh {totalBudget.toFixed(2)}</p>
              </div>
              <div className="p-4 bg-green-100 dark:bg-green-900 rounded-lg">
                <TrendingUpIcon className="w-8 h-8 mx-auto text-green-600 dark:text-green-400 mb-2" />
                <h4 className="font-semibold text-green-800 dark:text-green-200">Total Spent</h4>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">Ksh {totalSpent.toFixed(2)}</p>
              </div>
              <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
                <BellIcon className="w-8 h-8 mx-auto text-gray-600 dark:text-gray-400 mb-2" />
                <h4 className="font-semibold text-gray-800 dark:text-gray-200">Overall Progress</h4>
                <div className="mt-2 h-3 bg-gray-300 dark:bg-gray-600 rounded-full">
                  <div className={`h-full rounded-full ${getProgressColor(totalProgress)}`} style={{ width: `${Math.min(totalProgress, 100)}%` }}></div>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">{totalProgress.toFixed(0)}% used</p>
              </div>
            </div>
          </Card>
          
          {/* Filters */}
          <Card className="col-span-1 md:col-span-2 lg:col-span-3">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Budget Filters</h3>
            <div className="flex flex-wrap items-center gap-4">
              <input
                className="flex-grow border rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="Search by name..."
                value={filterName}
                onChange={e => setFilterName(e.target.value)}
              />
              <select
                className="flex-grow border rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                value={filterCategory}
                onChange={e => setFilterCategory(e.target.value)}
              >
                <option value="">All Categories</option>
                <option value="Food">Food</option>
                <option value="Transport">Transport</option>
                <option value="Utilities">Utilities</option>
              </select>
              <select
                className="flex-grow border rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                value={filterStatus}
                onChange={e => setFilterStatus(e.target.value)}
              >
                <option value="">All Statuses</option>
                <option value="On Track">On Track</option>
                <option value="Nearing Limit">Nearing Limit</option>
                <option value="Exceeded">Exceeded</option>
              </select>
            </div>
          </Card>

          {/* Budget List */}
          <Card className="col-span-1 md:col-span-2 lg:col-span-3">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Budget List</h3>
            {error ? (
              <div className="text-red-500 text-center">{error}</div>
            ) : budgets.length === 0 ? (
              <div className="text-center text-gray-500 dark:text-gray-300">No budgets found.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border rounded-lg shadow-inner mb-4 min-w-[600px] bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
                  <thead>
                    <tr className="bg-gray-100 dark:bg-gray-700 text-sm uppercase">
                      <th className="p-4 text-left rounded-tl-lg">Name</th>
                      <th className="p-4 text-left">Category</th>
                      <th className="p-4 text-left">Amount</th>
                      <th className="p-4 text-left">Spent</th>
                      <th className="p-4 text-left">Progress</th>
                      <th className="p-4 text-left rounded-tr-lg">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {budgets.map((budget, idx) => (
                      <tr key={idx} className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
                        <td className="p-4">{budget.name}</td>
                        <td className="p-4">{budget.category}</td>
                        <td className="p-4">Ksh {budget.amount}</td>
                        <td className="p-4">Ksh {budget.spent}</td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                              <div
                                className={`${getProgressColor(budget.progress)} h-3 rounded-full`}
                                style={{ width: `${Math.min(budget.progress, 100)}%` }}
                              ></div>
                            </div>
                            <span className="text-xs text-gray-500 dark:text-gray-300">{budget.progress.toFixed(0)}%</span>
                          </div>
                        </td>
                        <td className="p-4 flex gap-2">
                          <Button
                            variant="secondary"
                            onClick={() => {
                              setForm({ name: budget.name, amount: budget.amount, category: budget.category });
                              setEditId(budget._id);
                            }}
                            className="px-2 py-1"
                          >
                            <PencilIcon className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="danger"
                            onClick={() => handleDeleteBudget(budget._id)}
                            className="px-2 py-1"
                          >
                            <TrashIcon className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
          
          {/* Integrated CRUD Form */}
          <Card>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
              {editId ? 'Edit Budget' : 'Add New Budget'}
            </h3>
            <form onSubmit={handleSaveBudget} className="flex flex-col gap-4">
              <input
                className="w-full border rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="Budget Name (e.g., Food)"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                required
              />
              <input
                className="w-full border rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="Amount (e.g., 5000)"
                type="number"
                value={form.amount}
                onChange={e => setForm({ ...form, amount: e.target.value })}
                required
              />
              <input
                className="w-full border rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="Category (e.g., Food, Utilities)"
                value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value })}
                required
              />
              <div className="flex gap-2">
                <Button type="submit" className="flex items-center gap-1">
                  {editId ? (
                    <>
                      <PencilIcon className="w-4 h-4" /> Update
                    </>
                  ) : (
                    <>
                      <PlusCircleIcon className="w-4 h-4" /> Add
                    </>
                  )}
                </Button>
                {editId && (
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => {
                      setEditId(null);
                      setForm({ name: '', amount: '', category: '' });
                    }}
                    className="flex items-center gap-1"
                  >
                    <XCircleIcon className="w-4 h-4" /> Cancel
                  </Button>
                )}
              </div>
            </form>
          </Card>
          
          {/* Chart Widget */}
          <Card className="col-span-1 md:col-span-1">
            <ChartWidget
              title="Budget vs. Spending"
              subtitle="Monthly overview of your budgets"
              chartData={chartData}
              chartOptions={chartOptions}
            />
          </Card>
          
          {/* Advanced Features Card */}
          <Card className="col-span-1 md:col-span-1">
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Advanced Budgeting Features</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-700 dark:text-gray-200">Budget Rollover</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Any unspent budget at the end of the month can be set to automatically roll over to the next month, giving you more flexibility.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-gray-700 dark:text-gray-200">Historical Data & Trends</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Track your spending against budgets over time to identify trends and improve future financial planning.
                </p>
              </div>
              <div>
                <h4 className="font-medium text-gray-700 dark:text-gray-200">Alerts & Notifications</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Customize alerts to be notified when you are nearing your budget limit, helping you stay on track.
                </p>
              </div>
            </div>
          </Card>

        </div>
      </main>

      <div className="fixed left-0 right-0 bottom-0 z-40">
        <Footer />
      </div>
    </div>
  );
};

export default Budgets;