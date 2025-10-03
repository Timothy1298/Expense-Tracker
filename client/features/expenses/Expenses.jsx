import React, { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Loader from '../../components/Loader';
import axiosInstance from '../../services/axiosInstance';
import { exportToCSV } from '../../utils/exportToCSV';
import {
  XIcon,
  PencilIcon,
  TrashIcon,
} from '@heroicons/react/outline';

const Expenses = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTx, setModalTx] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [selected, setSelected] = useState([]);
  const [bulkCategory, setBulkCategory] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [dateRange, setDateRange] = useState('');
  const [form, setForm] = useState({ amount: '', category: '', date: '', description: '', type: 'Expense' });
  const [amountMin, setAmountMin] = useState('');
  const [amountMax, setAmountMax] = useState('');
  const [descSearch, setDescSearch] = useState('');
  const [customDateFrom, setCustomDateFrom] = useState('');
  const [customDateTo, setCustomDateTo] = useState('');
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const fetchExpenses = async () => {
      setLoading(true);
      setError('');
      try {
        const params = {
          page,
          pageSize,
          search,
          category,
          type: 'Expense',
          dateRange,
          amountMin,
          amountMax,
          descSearch,
          customDateFrom,
          customDateTo,
        };
        const res = await axiosInstance.get('/transactions', { params });
        if (res.data.data && res.data.totalPages) {
          setExpenses(res.data.data);
          setTotalPages(res.data.totalPages);
        } else {
          setExpenses(res.data);
          setTotalPages(1);
        }
      } catch (err) {
        setError('Failed to load expenses');
      } finally {
        setLoading(false);
      }
    };
    fetchExpenses();
  }, [search, category, dateRange, page, pageSize, amountMin, amountMax, descSearch, customDateFrom, customDateTo]);

  const handleEdit = (tx) => {
    setForm({
      amount: tx.amount,
      category: tx.category,
      date: tx.date ? tx.date.slice(0, 10) : '',
      description: tx.description,
      type: tx.type || 'Expense',
    });
    setEditId(tx._id);
    setModalOpen(false);
  };

  const handleDelete = async (txId) => {
    if (!window.confirm('Delete this expense?')) return;
    try {
      await axiosInstance.delete(`/transactions/${txId}`);
      setExpenses(expenses.filter(t => t._id !== txId));
      setModalOpen(false);
    } catch {
      alert('Failed to delete expense');
    }
  };

  const handleBulkDelete = async () => {
    if (!window.confirm('Delete selected expenses?')) return;
    try {
      await Promise.all(selected.map(id => axiosInstance.delete(`/transactions/${id}`)));
      setExpenses(expenses.filter(t => !selected.includes(t._id)));
      setSelected([]);
    } catch {
      alert('Failed to delete some expenses');
    }
  };

  const handleBulkCategoryUpdate = async () => {
    if (!bulkCategory) return;
    try {
      await Promise.all(
        selected.map(id =>
          axiosInstance.put(`/transactions/${id}`, { category: bulkCategory })
        )
      );
      setLoading(true);
      const res = await axiosInstance.get('/transactions', { params: { type: 'Expense' } });
      setExpenses(res.data.data || res.data);
      setLoading(false);
      setSelected([]);
      setBulkCategory('');
    } catch {
      alert('Failed to update categories for some expenses');
    }
  };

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
          <Card className="col-span-1 md:col-span-2 lg:col-span-3">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Expense Filters</h2>
            <div className="flex flex-wrap items-center gap-4">
             
              <select
                className="border rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                value={dateRange}
                onChange={e => setDateRange(e.target.value)}
              >
                <option value="">Date Range</option>
                <option value="7d">Last 7 Days</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
              </select>
              <select
                className="border rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                value={category}
                onChange={e => setCategory(e.target.value)}
              >
                <option value="">Category</option>
                <option value="Food">Food</option>
                <option value="Transport">Transport</option>
                <option value="Utilities">Utilities</option>
              </select>
              <Button onClick={() => console.log('Import CSV/OFX')}>Import CSV/OFX</Button>
              <Button variant="secondary" onClick={() => exportToCSV(expenses)}>
                Export CSV
              </Button>
            </div>
          </Card>

          <Card className="col-span-1 md:col-span-2 lg:col-span-3">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Expense List</h2>
            <div className="overflow-x-auto">
              {loading ? (
                <Loader type="spinner" />
              ) : error ? (
                <div className="text-red-500 text-center">{error}</div>
              ) : (
                <>
                  {selected.length > 0 && (
                    <Card className="flex items-center gap-4 mb-4 p-4 bg-gray-100 dark:bg-gray-700">
                      <span className="font-semibold text-gray-800 dark:text-gray-200">{selected.length} selected</span>
                      <Button variant="danger" onClick={handleBulkDelete}>
                        Delete Selected
                      </Button>
                      <select
                        className="border rounded-md px-3 py-2 bg-white dark:bg-gray-800 text-gray-800 dark:text-white"
                        value={bulkCategory}
                        onChange={e => setBulkCategory(e.target.value)}
                      >
                        <option value="">Set Category</option>
                        <option value="Food">Food</option>
                        <option value="Transport">Transport</option>
                        <option value="Utilities">Utilities</option>
                        <option value="Other">Other</option>
                      </select>
                      <Button disabled={!bulkCategory} onClick={handleBulkCategoryUpdate}>
                        Set Category
                      </Button>
                    </Card>
                  )}
                  <table className="w-full border rounded-lg shadow-inner mb-4 min-w-[700px] bg-white dark:bg-gray-800 text-gray-800 dark:text-white">
                    <thead>
                      <tr className="bg-gray-100 dark:bg-gray-700 text-sm uppercase">
                        <th className="p-4 text-left rounded-tl-lg">
                          <input
                            type="checkbox"
                            className="form-checkbox"
                            checked={selected.length === expenses.length && expenses.length > 0}
                            onChange={e => setSelected(e.target.checked ? expenses.map(t => t._id) : [])}
                          />
                        </th>
                        <th className="p-4 text-left">Amount</th>
                        <th className="p-4 text-left">Category</th>
                        <th className="p-4 text-left">Date</th>
                        <th className="p-4 text-left">Description</th>
                        <th className="p-4 text-left">Type</th>
                        <th className="p-4 text-left rounded-tr-lg">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {expenses.map(tx => (
                        <tr
                          key={tx._id}
                          className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 cursor-pointer"
                          onClick={() => {
                            setModalTx(tx);
                            setModalOpen(true);
                          }}
                        >
                          <td className="p-4">
                            <input
                              type="checkbox"
                              className="form-checkbox"
                              checked={selected.includes(tx._id)}
                              onChange={e => {
                                e.stopPropagation();
                                setSelected(e.target.checked ? [...selected, tx._id] : selected.filter(id => id !== tx._id));
                              }}
                              onClick={e => e.stopPropagation()}
                            />
                          </td>
                          <td className="p-4">{tx.amount}</td>
                          <td className="p-4">{tx.category}</td>
                          <td className="p-4">{tx.date && tx.date.slice(0, 10)}</td>
                          <td className="p-4">{tx.description}</td>
                          <td className="p-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${tx.type === 'Income' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                              {tx.type}
                            </span>
                          </td>
                          <td className="p-4 flex gap-2">
                            <Button
                              variant="secondary"
                              onClick={e => { e.stopPropagation(); handleEdit(tx); }}
                              className="px-2 py-1"
                            >
                              <PencilIcon className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="danger"
                              onClick={e => { e.stopPropagation(); handleDelete(tx._id); }}
                              className="px-2 py-1"
                            >
                              <TrashIcon className="w-4 h-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="flex justify-end items-center gap-4 mt-4 text-gray-700 dark:text-gray-200">
                    <Button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>
                      Previous
                    </Button>
                    <span>Page {page} of {totalPages}</span>
                    <Button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>
                      Next
                    </Button>
                    <select
                      className="ml-2 border rounded-md px-3 py-2 bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={pageSize}
                      onChange={e => { setPageSize(Number(e.target.value)); setPage(1); }}
                    >
                      {[5, 10, 20, 50].map(size => (
                        <option key={size} value={size}>{size} / page</option>
                      ))}
                    </select>
                  </div>
                </>
              )}
            </div>
          </Card>

          <Card className="col-span-1 md:col-span-2 lg:col-span-3">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
              {editId ? 'Edit Expense' : 'Add New Expense'}
            </h3>
            <form
              className="flex flex-col md:flex-row gap-4 flex-wrap items-center"
              onSubmit={async e => {
                e.preventDefault();
                try {
                  if (editId) {
                    await axiosInstance.put(`/transactions/${editId}`, form);
                    setEditId(null);
                  } else {
                    await axiosInstance.post('/transactions', form);
                  }
                  setForm({ amount: '', category: '', date: '', description: '', type: 'Expense' });
                  setLoading(true);
                  const res = await axiosInstance.get('/transactions', { params: { type: 'Expense' } });
                  setExpenses(res.data.data || res.data);
                  setLoading(false);
                } catch {
                  alert('Failed to save expense');
                }
              }}
            >
              <input
                className="flex-grow border rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="Amount"
                type="number"
                value={form.amount}
                onChange={e => setForm({ ...form, amount: e.target.value })}
                required
              />
              <input
                className="flex-grow border rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="Category"
                value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value })}
                required
              />
              <input
                className="flex-grow border rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                type="date"
                value={form.date}
                onChange={e => setForm({ ...form, date: e.target.value })}
                required
              />
              <input
                className="flex-grow border rounded-md px-3 py-2 bg-white dark:bg-gray-700 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="Description"
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
              />
              <Button type="submit">{editId ? 'Update' : 'Add'}</Button>
              {editId && (
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    setEditId(null);
                    setForm({ amount: '', category: '', date: '', description: '', type: 'Expense' });
                  }}
                >
                  Cancel
                </Button>
              )}
            </form>
          </Card>
        </div>
      </main>

      {modalOpen && modalTx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4">
          <Card className="w-full max-w-md relative animate-fade-in">
            <Button
              variant="flat"
              onClick={() => setModalOpen(false)}
              className="absolute top-2 right-2 p-1 text-gray-400 hover:text-gray-700 dark:hover:text-white transition"
            >
              <XIcon className="w-6 h-6" />
            </Button>
            <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Expense Details</h3>
            <div className="space-y-2 text-gray-800 dark:text-gray-100">
              <div><span className="font-semibold">Amount:</span> {modalTx.amount}</div>
              <div><span className="font-semibold">Category:</span> {modalTx.category}</div>
              <div><span className="font-semibold">Date:</span> {modalTx.date && modalTx.date.slice(0, 10)}</div>
              <div><span className="font-semibold">Description:</span> {modalTx.description}</div>
            </div>
            <div className="flex gap-3 mt-6">
              <Button onClick={() => handleEdit(modalTx)} className="flex items-center gap-1">
                <PencilIcon className="w-4 h-4" /> Edit
              </Button>
              <Button variant="danger" onClick={() => handleDelete(modalTx._id)} className="flex items-center gap-1">
                <TrashIcon className="w-4 h-4" /> Delete
              </Button>
            </div>
          </Card>
        </div>
      )}

      <div className="fixed left-0 right-0 bottom-0 z-40">
        <Footer />
      </div>
    </div>
  );
};

export default Expenses;