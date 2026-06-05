import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Activity, LayoutDashboard, Settings, LogOut } from 'lucide-react';

export default function AdminLayout() {
  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-6 flex items-center space-x-3 border-b border-gray-800">
          <Activity className="h-8 w-8 text-purple-400" />
          <span className="font-bold text-lg leading-tight">VRS Admin<br/>Portal</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link to="/portal" className="flex items-center space-x-3 bg-purple-600/20 text-purple-400 px-4 py-3 rounded-lg font-medium">
            <LayoutDashboard className="h-5 w-5" /> <span>Quote Requests</span>
          </Link>
          <Link to="/portal" className="flex items-center space-x-3 text-gray-400 hover:text-white hover:bg-gray-800 px-4 py-3 rounded-lg font-medium transition-colors">
            <Settings className="h-5 w-5" /> <span>Settings</span>
          </Link>
        </nav>
        <div className="p-4 border-t border-gray-800">
          <Link to="/" className="flex items-center space-x-3 text-gray-400 hover:text-white px-4 py-3 rounded-lg transition-colors">
            <LogOut className="h-5 w-5" /> <span>Exit to Storefront</span>
          </Link>
        </div>
      </aside>

      {/* Admin Main Content */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}