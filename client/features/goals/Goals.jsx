import React, { useEffect, useState } from 'react';
import Card from '../../components/Card';
import ChartWidget from '../../components/ChartWidget';
import Button from '../../components/Button';
import Loader from '../../components/Loader';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import DataTable from '../../components/DataTable';
import axiosInstance from '../../services/axiosInstance';
import {
  PencilIcon,
  TrashIcon,
  PlusCircleIcon,
  XCircleIcon,
  CurrencyDollarIcon,
  FlagIcon,
  TrendingUpIcon,
  BellIcon,
  CalendarIcon,
  ChartBarIcon,
} from '@heroicons/react/outline';

const Goals = () => {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', targetAmount: '', savedAmount: '', deadline: '' });
  const [editId, setEditId] = useState(null);

  // Mock data for new features
  const mockGoals = [
    { id: 1, name: 'Vacation Fund', targetAmount: 200000, savedAmount: 55000, deadline: 'Dec 31, 2026' },
    { id: 2, name: 'Down Payment', targetAmount: 1500000, savedAmount: 300000, deadline: 'Dec 31, 2028' },
    { id: 3, name: 'New Laptop', targetAmount: 150000, savedAmount: 120000, deadline: 'Nov 1, 2025' },
  ];

  const mockSummary = {
    totalGoalsValue: mockGoals.reduce((sum, goal) => sum + goal.targetAmount, 0),
    totalSaved: mockGoals.reduce((sum, goal) => sum + goal.savedAmount, 0),
    overallProgress: Math.round((mockGoals.reduce((sum, goal) => sum + goal.savedAmount, 0) / mockGoals.reduce((sum, goal) => sum + goal.targetAmount, 0)) * 100),
  };

  const mockContributionHistory = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Vacation Fund',
        data: [5000, 10000, 5000, 15000, 10000, 10000],
        borderColor: '#3b82f6', // blue-500
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        tension: 0.4,
      },
      {
        label: 'Down Payment',
        data: [10000, 20000, 15000, 25000, 20000, 15000],
        borderColor: '#22c55e', // green-500
        backgroundColor: 'rgba(34, 197, 94, 0.2)',
        tension: 0.4,
      },
    ],
  };

  const mockTimelineData = [
    { id: 1, goal: 'New Laptop', monthlyContribution: 50000, timeline: '2 Months' },
    { id: 2, goal: 'Vacation Fund', monthlyContribution: 10000, timeline: '18 Months' },
  ];

  const mockAlerts = [
    { id: 1, message: 'You are off track on your Vacation Fund goal. Increase contribution by Ksh 5,000/month.', status: 'warning' },
    { id: 2, message: 'Congratulations! You are on track to achieve your New Laptop goal.', status: 'success' },
  ];

  const fetchGoals = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axiosInstance.get('/goals');
      setGoals(res.data);
    } catch (err) {
      setError('Failed to load goals');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleSaveGoal = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editId) {
        await axiosInstance.put(`/goals/${editId}`, form);
        setEditId(null);
        alert('Goal updated successfully!');
      } else {
        await axiosInstance.post('/goals', form);
        alert('Goal added successfully!');
      }
      setForm({ name: '', targetAmount: '', savedAmount: '', deadline: '' });
      fetchGoals();
    } catch {
      alert('Failed to save goal');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteGoal = async (id) => {
    if (!window.confirm('Are you sure you want to delete this goal?')) return;
    setLoading(true);
    try {
      await axiosInstance.delete(`/goals/${id}`);
      alert('Goal deleted successfully!');
      fetchGoals();
    } catch {
      alert('Failed to delete goal');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-gray-100 dark:bg-gray-900 transition-all duration-300 ease-in-out">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-40">
        <Header onLogout={() => console.log('Logout')} />
      </div>

      {/* Sidebar */}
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
          <h2 className="col-span-1 md:col-span-2 lg:col-span-3 text-2xl font-bold text-gray-800 dark:text-white mb-2">My Financial Goals</h2>

          {loading ? (
            <div className="col-span-full flex items-center justify-center min-h-[50vh]">
              <Loader type="spinner" theme="blue" />
            </div>
          ) : error ? (
            <div className="col-span-full text-red-500 text-center">{error}</div>
          ) : (
            <>
              {/* Financial Summary Widgets */}
              <Card className="bg-gradient-to-r from-blue-500 to-blue-700 text-white shadow-lg">
                <h3 className="text-lg font-medium mb-1">Total Goals Value</h3>
                <p className="text-3xl font-bold">Ksh {mockSummary.totalGoalsValue.toLocaleString()}</p>
              </Card>

              <Card className="bg-gradient-to-r from-green-500 to-green-700 text-white shadow-lg">
                <h3 className="text-lg font-medium mb-1">Total Saved</h3>
                <p className="text-3xl font-bold">Ksh {mockSummary.totalSaved.toLocaleString()}</p>
              </Card>

              <Card className="bg-gradient-to-r from-yellow-500 to-yellow-700 text-white shadow-lg">
                <h3 className="text-lg font-medium mb-1">Overall Progress</h3>
                <p className="text-3xl font-bold">{mockSummary.overallProgress}%</p>
              </Card>

              {/* Goal Management */}
              <Card className="col-span-1 md:col-span-1">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
                  {editId ? 'Edit Goal' : 'Add New Goal'}
                </h3>
                <form onSubmit={handleSaveGoal} className="flex flex-col gap-4">
                  <input
                    className="w-full border rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    placeholder="Goal Name (e.g., Vacation Fund)"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                  <input
                    type="number"
                    className="w-full border rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    placeholder="Target Amount (Ksh)"
                    value={form.targetAmount}
                    onChange={(e) => setForm({ ...form, targetAmount: e.target.value })}
                    required
                  />
                  <input
                    type="number"
                    className="w-full border rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    placeholder="Saved Amount (Ksh)"
                    value={form.savedAmount}
                    onChange={(e) => setForm({ ...form, savedAmount: e.target.value })}
                    required
                  />
                  <input
                    type="date"
                    className="w-full border rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    placeholder="Deadline"
                    value={form.deadline}
                    onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                  />
                  <div className="flex gap-2">
                    <Button type="submit" className="flex items-center gap-1">
                      {editId ? (
                        <>
                          <PencilIcon className="w-4 h-4" /> Update
                        </>
                      ) : (
                        <>
                          <PlusCircleIcon className="w-4 h-4" /> Add Goal
                        </>
                      )}
                    </Button>
                    {editId && (
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => {
                          setEditId(null);
                          setForm({ name: '', targetAmount: '', savedAmount: '', deadline: '' });
                        }}
                        className="flex items-center gap-1"
                      >
                        <XCircleIcon className="w-4 h-4" /> Cancel
                      </Button>
                    )}
                  </div>
                </form>
              </Card>

              {/* Goal List */}
              <Card className="col-span-1 md:col-span-2">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Goal List</h3>
                <div className="overflow-x-auto">
                  <table className="w-full border rounded-lg shadow-inner mb-4 min-w-[400px] bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
                    <thead>
                      <tr className="bg-gray-100 dark:bg-gray-700 text-sm uppercase">
                        <th className="p-4 text-left rounded-tl-lg">Name</th>
                        <th className="p-4 text-left">Progress</th>
                        <th className="p-4 text-left">Deadline</th>
                        <th className="p-4 text-left rounded-tr-lg">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockGoals.map((goal, idx) => (
                        <tr
                          key={idx}
                          className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
                        >
                          <td className="p-4 font-medium">{goal.name}</td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                                <div
                                  className="bg-green-500 h-2.5 rounded-full"
                                  style={{ width: `${(goal.savedAmount / goal.targetAmount) * 100}%` }}
                                ></div>
                              </div>
                              <span className="text-xs text-gray-500 dark:text-gray-300">{Math.round((goal.savedAmount / goal.targetAmount) * 100)}%</span>
                            </div>
                          </td>
                          <td className="p-4">{goal.deadline}</td>
                          <td className="p-4 flex gap-2">
                            <Button
                              variant="secondary"
                              onClick={() => {
                                setForm({ name: goal.name, targetAmount: goal.targetAmount, savedAmount: goal.savedAmount, deadline: goal.deadline });
                                setEditId(goal.id);
                              }}
                              className="px-2 py-1"
                            >
                              <PencilIcon className="w-4 h-4" />
                            </Button>
                            <Button variant="danger" onClick={() => handleDeleteGoal(goal.id)} className="px-2 py-1">
                              <TrashIcon className="w-4 h-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>

              {/* Goal Tracking and Visualization */}
              <ChartWidget
                title="Goal Contribution History"
                subtitle="Monthly Savings"
                chartData={mockContributionHistory}
                chartOptions={{}}
                className="col-span-1 md:col-span-2"
              />
              <Card className="col-span-1">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5" /> Goal Timelines
                </h3>
                <DataTable
                  data={mockTimelineData}
                  headers={['Goal', 'Monthly Contribution', 'Timeline']}
                  columns={['goal', 'monthlyContribution', 'timeline']}
                />
              </Card>

              {/* Automation and Alerts */}
              <Card className="col-span-1 md:col-span-2 lg:col-span-1">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                  <BellIcon className="w-5 h-5" /> Goal Alerts
                </h3>
                <ul className="space-y-4">
                  {mockAlerts.map((alert, idx) => (
                    <li key={idx} className={`p-4 rounded-lg flex items-center gap-4 ${alert.status === 'warning' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                      <div className="flex-shrink-0">
                        {alert.status === 'warning' ? (
                          <div className="w-8 h-8 rounded-full bg-yellow-500 text-white flex items-center justify-center">!</div>
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center">✓</div>
                        )}
                      </div>
                      <p className="text-sm">{alert.message}</p>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="col-span-1 md:col-span-1">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                  <CurrencyDollarIcon className="w-5 h-5" /> Auto-Save Rules
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700">
                    <div>
                      <h4 className="font-semibold">Paycheck Auto-Save</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Save 10% of every paycheck towards your goals.
                      </p>
                    </div>
                    <Button variant="secondary" className="px-2 py-1">Edit</Button>
                  </div>
                  <Button variant="primary" className="w-full flex items-center justify-center gap-2">
                    <PlusCircleIcon className="w-5 h-5" /> Add New Auto-Save Rule
                  </Button>
                </div>
              </Card>
            </>
          )}
        </div>
      </main>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 z-40">
        <Footer />
      </div>
    </div>
  );
};

export default Goals;