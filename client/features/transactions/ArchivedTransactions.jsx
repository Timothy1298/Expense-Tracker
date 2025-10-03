import React from 'react';
import Card from '../../components/Card';

const ArchivedTransactions = () => {
  // TODO: Fetch archived transactions from /api/transactions/archived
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
          <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">Archived Transactions</h2>
          <Card>
            <h3 className="text-lg font-semibold mb-2">Archived List View</h3>
            <ul className="space-y-2 text-sm">
              <li>Transaction #1 <button className="text-xs text-green-500 ml-2">Restore</button></li>
              <li>Transaction #2 <button className="text-xs text-green-500 ml-2">Restore</button></li>
            </ul>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold mb-2">Archived Data Summary</h3>
            <p className="text-sm">Total archived: 2</p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold mb-2">Search/Filter Archived</h3>
            <input className="border rounded px-2 py-1 w-full" placeholder="Search archived transactions..." />
          </Card>
        </main>
        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default ArchivedTransactions;
