import React from 'react';
import Card from '../../components/Card';

const Profile = () => {
  // TODO: Fetch profile data from /api/profile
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
          <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">Profile</h2>
          <Card>
            <h3 className="text-lg font-semibold mb-2">Update Personal Info</h3>
            <form className="space-y-2">
              <input className="border rounded px-2 py-1 w-full" placeholder="Name" />
              <input className="border rounded px-2 py-1 w-full" placeholder="Email" />
              <button className="bg-blue-500 text-white px-3 py-1 rounded">Update</button>
            </form>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold mb-2">Change Password</h3>
            <form className="space-y-2">
              <input className="border rounded px-2 py-1 w-full" type="password" placeholder="Current Password" />
              <input className="border rounded px-2 py-1 w-full" type="password" placeholder="New Password" />
              <button className="bg-blue-500 text-white px-3 py-1 rounded">Change Password</button>
            </form>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold mb-2">2FA Setup</h3>
            <button className="bg-green-500 text-white px-3 py-1 rounded">Enable 2FA</button>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold mb-2">Subscription Management</h3>
            <p className="text-sm">Current Plan: Free</p>
            <button className="bg-blue-500 text-white px-3 py-1 rounded">Upgrade</button>
          </Card>
          <Card>
            <h3 className="text-lg font-semibold mb-2">Help & Support</h3>
            <button className="bg-gray-700 text-white px-3 py-1 rounded">Contact Support</button>
          </Card>
        </main>
        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default Profile;
