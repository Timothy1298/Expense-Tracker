import React, { useState } from 'react';
import { PencilIcon, ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/outline';

const sampleData = [
  {
    id: 1,
    name: 'Grocery Shopping',
    amount: 'Ksh 1,200',
    category: 'Food',
    date: 'Sep 28, 2025',
    status: 'Completed',
  },
  {
    id: 2,
    name: 'Electricity Bill',
    amount: 'Ksh 3,500',
    category: 'Utilities',
    date: 'Sep 25, 2025',
    status: 'Pending',
  },
];

const DataTable = ({ data }) => {
  const [expandedRow, setExpandedRow] = useState(null);
  const [sortColumn, setSortColumn] = useState('date');
  const [sortAsc, setSortAsc] = useState(true);

  const handleSort = (column) => {
    if (sortColumn === column) {
      setSortAsc(!sortAsc);
    } else {
      setSortColumn(column);
      setSortAsc(true);
    }
  };

  const tableData = Array.isArray(data) && data.length > 0 ? data : sampleData;
  const sortedData = [...tableData].sort((a, b) => {
    const valA = a[sortColumn];
    const valB = b[sortColumn];
    return sortAsc ? String(valA).localeCompare(String(valB)) : String(valB).localeCompare(String(valA));
  });

  return (
    <div className="w-full overflow-x-auto bg-white dark:bg-gray-900 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 transition-all duration-300 ease-in-out">
      <table
        className="table-auto min-w-[600px] divide-y divide-gray-200 dark:divide-gray-700 text-sm md:text-base block md:table"
        role="table"
        aria-label="Expense Table"
      >
        <thead className="bg-gray-100 dark:bg-gray-800 sticky top-0 z-10 shadow-sm">
          <tr className="text-left font-semibold uppercase text-gray-600 dark:text-gray-300">
            <th
              className="px-4 py-3 cursor-pointer hover:text-blue-500 transition-transform"
              onClick={() => handleSort('name')}
              aria-sort={sortColumn === 'name' ? (sortAsc ? 'ascending' : 'descending') : 'none'}
            >
              Name
            </th>
            <th
              className="px-4 py-3 cursor-pointer hover:text-blue-500 transition-transform"
              onClick={() => handleSort('amount')}
              aria-sort={sortColumn === 'amount' ? (sortAsc ? 'ascending' : 'descending') : 'none'}
            >
              Amount
            </th>
            <th className="px-4 py-3">Category</th>
            <th
              className="px-4 py-3 cursor-pointer hover:text-blue-500 transition-transform"
              onClick={() => handleSort('date')}
              aria-sort={sortColumn === 'date' ? (sortAsc ? 'ascending' : 'descending') : 'none'}
            >
              Date
            </th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {sortedData.map((item, index) => (
            <tr
              key={item.id}
              className={`group hover:bg-blue-50 dark:hover:bg-gray-800 transition-colors duration-200 cursor-pointer ${
                index % 2 === 0 ? 'even:bg-gray-50 dark:even:bg-gray-900' : ''
              } ${expandedRow === item.id ? 'bg-blue-100 dark:bg-gray-800 border-l-4 border-blue-500' : ''}`}
              onClick={() => setExpandedRow(expandedRow === item.id ? null : item.id)}
            >
              <td className="px-4 py-3 text-gray-700 dark:text-gray-200 whitespace-nowrap truncate group-hover:text-blue-600 transition-all duration-200">
                {item.name}
              </td>
              <td className="px-4 py-3 text-gray-700 dark:text-gray-200">{item.amount}</td>
              <td className="px-4 py-3">
                <span className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded text-xs">{item.category}</span>
              </td>
              <td className="px-4 py-3 text-gray-700 dark:text-gray-200">{item.date}</td>
              <td className="px-4 py-3">
                <span
                  className={`px-2 py-1 rounded-full text-xs ${
                    item.status === 'Completed'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}
                >
                  {item.status}
                </span>
              </td>
              <td className="px-4 py-3 inline-flex items-center space-x-2">
                <PencilIcon className="w-4 h-4 text-blue-500 hover:scale-110 transition-transform" />
                {expandedRow === item.id ? (
                  <ChevronUpIcon className="w-4 h-4 text-gray-500" />
                ) : (
                  <ChevronDownIcon className="w-4 h-4 text-gray-500" />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
