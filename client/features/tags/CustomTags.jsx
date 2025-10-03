import React from 'react';
import Card from '../../components/Card';

const CustomTags = () => {
  // TODO: Fetch tags from /api/tags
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
          <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">Custom Tags</h2>
          <Card>
            <h3 className="text-lg font-semibold mb-2">Tag Management</h3>
            <div className="flex gap-2 mb-4">
              <input className="border rounded px-2 py-1" placeholder="New tag name" />
              <button className="bg-blue-500 text-white px-3 py-1 rounded">Add Tag</button>
            </div>
            <ul className="space-y-2 text-sm">
              <li>Food <button className="text-xs text-red-500 ml-2">Delete</button></li>
              <li>Transport <button className="text-xs text-red-500 ml-2">Delete</button></li>
              <li>Entertainment <button className="text-xs text-red-500 ml-2">Delete</button></li>
            </ul>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold mb-2">Transaction Tagging</h3>
            <p className="text-sm">Tag your transactions for better filtering and reporting.</p>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold mb-2">Filter/Search by Tags</h3>
            <input className="border rounded px-2 py-1 w-full" placeholder="Search by tag..." />
          </Card>
        </main>
        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default CustomTags;
