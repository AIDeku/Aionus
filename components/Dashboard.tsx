import React, { useState } from 'react';
import DashboardSidebar from './DashboardSidebar';
import DashboardPage from './DashboardPage';

const Dashboard: React.FC = () => {
  const [activeView, setActiveView] = useState('dashboard');

  return (
    <div className="flex h-screen bg-gray-50 text-gray-800 font-sans">
      <DashboardSidebar activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1 overflow-y-auto">
        <DashboardPage />
      </main>
    </div>
  );
};

export default Dashboard;