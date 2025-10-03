import React, { useEffect, useState } from 'react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Loader from '../../components/Loader';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ChartWidget from '../../components/ChartWidget';
import { chartData, chartOptions } from '../../components/chartData';
import axiosInstance from '../../services/axiosInstance';
import {
  PencilIcon,
  TrashIcon,
  PlusCircleIcon,
  XCircleIcon,
  CalculatorIcon,
  ChartBarIcon,
} from '@heroicons/react/outline';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '' });
  const [editId, setEditId] = useState(null);

  const fetchCategories = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axiosInstance.get('/categories');
      setCategories(res.data);
    } catch (err) {
      setError('Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSaveCategory = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editId) {
        await axiosInstance.put(`/categories/${editId}`, form);
        setEditId(null);
        alert('Category updated successfully!');
      } else {
        await axiosInstance.post('/categories', form);
        alert('Category added successfully!');
      }
      setForm({ name: '' });
      fetchCategories();
    } catch {
      alert('Failed to save category');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCategory = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category?')) return;
    setLoading(true);
    try {
      await axiosInstance.delete(`/categories/${id}`);
      alert('Category deleted successfully!');
      fetchCategories();
    } catch {
      alert('Failed to delete category');
    } finally {
      setLoading(false);
    }
  };

  // Mock data for new features
  const mockSubcategories = [
    { id: 1, name: 'Groceries', parent: 'Food' },
    { id: 2, name: 'Dining Out', parent: 'Food' },
    { id: 3, name: 'Public Transport', parent: 'Transport' },
  ];
  const mockBudgets = [
    { category: 'Food', budget: 20000, spent: 15000 },
    { category: 'Transport', budget: 5000, spent: 4500 },
  ];
  const mockSpendingTrendsData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Food Spending',
        data: [5000, 6000, 5500, 7000, 6500, 8000],
        borderColor: '#ef4444', // red-500
        backgroundColor: 'rgba(239, 68, 68, 0.2)',
        tension: 0.4,
      },
      {
        label: 'Transport Spending',
        data: [2000, 2200, 1800, 2500, 2100, 2800],
        borderColor: '#3b82f6', // blue-500
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        tension: 0.4,
      },
    ],
  };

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
          <h2 className="col-span-1 md:col-span-2 lg:col-span-3 text-2xl font-bold text-gray-800 dark:text-white mb-2">
            Categories & Management
          </h2>

          {loading ? (
            <div className="col-span-full flex items-center justify-center min-h-[50vh]">
              <Loader type="spinner" theme="blue" />
            </div>
          ) : error ? (
            <div className="col-span-full text-red-500 text-center">{error}</div>
          ) : (
            <>
              {/* Add/Edit/Delete Categories */}
              <Card className="col-span-1 md:col-span-1">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
                  {editId ? 'Edit Category' : 'Add New Category'}
                </h3>
                <form onSubmit={handleSaveCategory} className="flex flex-col gap-4">
                  <input
                    className="w-full border rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    placeholder="Category Name (e.g., Food)"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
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
                          setForm({ name: '' });
                        }}
                        className="flex items-center gap-1"
                      >
                        <XCircleIcon className="w-4 h-4" /> Cancel
                      </Button>
                    )}
                  </div>
                </form>
              </Card>

              {/* Category List */}
              <Card className="col-span-1 md:col-span-2">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Category List</h3>
                {categories.length === 0 ? (
                  <div className="text-center text-gray-500 dark:text-gray-300">No categories found.</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full border rounded-lg shadow-inner mb-4 min-w-[400px] bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
                      <thead>
                        <tr className="bg-gray-100 dark:bg-gray-700 text-sm uppercase">
                          <th className="p-4 text-left rounded-tl-lg">Name</th>
                          <th className="p-4 text-left rounded-tr-lg">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {categories.map((cat, idx) => (
                          <tr
                            key={idx}
                            className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
                          >
                            <td className="p-4">{cat.name}</td>
                            <td className="p-4 flex gap-2">
                              <Button
                                variant="secondary"
                                onClick={() => {
                                  setForm({ name: cat.name });
                                  setEditId(cat._id);
                                }}
                                className="px-2 py-1"
                              >
                                <PencilIcon className="w-4 h-4" />
                              </Button>
                              <Button variant="danger" onClick={() => handleDeleteCategory(cat._id)} className="px-2 py-1">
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

              {/* Subcategory Hierarchy */}
              <Card className="col-span-1 md:col-span-1">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Subcategory Hierarchy</h3>
                <ul className="space-y-2 text-sm">
                  {mockSubcategories.map((sub, idx) => (
                    <li key={idx} className="flex items-center justify-between p-2 rounded-md bg-gray-50 dark:bg-gray-700">
                      <span>
                        <span className="font-bold">{sub.parent}</span> / {sub.name}
                      </span>
                      <div className="flex gap-2">
                        <Button variant="secondary" className="px-2 py-1">
                          <PencilIcon className="w-4 h-4" />
                        </Button>
                        <Button variant="danger" className="px-2 py-1">
                          <TrashIcon className="w-4 h-4" />
                        </Button>
                      </div>
                    </li>
                  ))}
                  <div className="mt-4">
                    <Button variant="primary" className="flex items-center gap-1">
                      <PlusCircleIcon className="w-4 h-4" /> Add Subcategory
                    </Button>
                  </div>
                </ul>
              </Card>

              {/* Budgeting per Category */}
              <Card className="col-span-1 md:col-span-1">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Category Budgets</h3>
                <div className="space-y-4">
                  {mockBudgets.map((budget, idx) => (
                    <div key={idx} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg shadow-inner">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-semibold text-gray-700 dark:text-gray-300">{budget.category}</span>
                        <span className="text-sm font-medium text-blue-500">
                          Ksh {budget.spent} / {budget.budget}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2.5">
                        <div
                          className="bg-blue-600 h-2.5 rounded-full"
                          style={{ width: `${(budget.spent / budget.budget) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                  <div className="mt-4">
                    <Button variant="primary" className="flex items-center gap-1">
                      <CalculatorIcon className="w-4 h-4" /> Set Budget
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Spending Trends Chart */}
              <ChartWidget
                className="col-span-1 md:col-span-2 lg:col-span-1"
                title="Category Spending Trends"
                subtitle="Historical Overview"
                chartData={mockSpendingTrendsData}
                chartOptions={chartOptions}
              />

              {/* Quick Actions & Tips */}
              <Card className="col-span-1 md:col-span-1">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-4">
                  <Button variant="primary" className="flex items-center justify-center gap-2">
                    <ChartBarIcon className="w-5 h-5" />
                    View Reports
                  </Button>
                  <Button variant="secondary" className="flex items-center justify-center gap-2">
                    <PencilIcon className="w-5 h-5" />
                    Recategorize
                  </Button>
                </div>
              </Card>

              {/* Additional Information */}
              <Card className="col-span-1 md:col-span-2 lg:col-span-3">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Additional Information</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  This tab allows you to manage your spending categories. Categories are essential for organizing your expenses and generating detailed reports. You can add new categories, as well as edit or delete existing ones.
                </p>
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

export default Categories;