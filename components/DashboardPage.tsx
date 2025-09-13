import React, { useState } from 'react';
import { RocketIcon, BellIcon, RefreshIcon, DownloadIcon } from './Icons';
import Tooltip from './Tooltip';

const DashboardHeader: React.FC = () => (
  <header className="flex items-center justify-between">
    <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
    <div className="flex items-center gap-4">
      <Tooltip text="Upgrade to a higher tier">
        <button className="flex items-center gap-2 bg-red-500 text-white font-semibold px-4 py-2 rounded-lg text-sm hover:bg-red-600 transition-colors">
          <RocketIcon className="w-4 h-4" />
          Upgrade Plan
        </button>
      </Tooltip>
      <Tooltip text="View notifications">
        <button className="p-2 text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded-full">
          <BellIcon className="w-6 h-6" />
        </button>
      </Tooltip>
      <div className="relative">
        <img
          className="w-10 h-10 rounded-full border-2 border-white shadow"
          src="https://i.pravatar.cc/48?u=demo-user"
          alt="User Avatar"
        />
        <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-400 ring-2 ring-white"></span>
      </div>
    </div>
  </header>
);

const UsageOverview: React.FC = () => (
  <section className="mt-8">
    <h2 className="text-xl font-semibold text-gray-800">Usage Overview</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
      {/* API Calls Card */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <div className="flex justify-between items-start">
          <p className="text-sm font-medium text-gray-500">API Calls</p>
          <Tooltip text="Refresh usage data">
            <button className="text-gray-400 hover:text-gray-600">
              <RefreshIcon className="w-5 h-5" />
            </button>
          </Tooltip>
        </div>
        <div className="mt-2">
          <p className="text-4xl font-bold text-gray-900">12,345</p>
          <p className="text-sm text-gray-500">out of 50,000</p>
        </div>
        <div className="mt-4">
          <div className="bg-gray-200 rounded-full h-2">
            <div className="bg-red-500 h-2 rounded-full" style={{ width: '24.69%' }}></div>
          </div>
        </div>
      </div>
      {/* Remaining Credits Card */}
      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <div className="flex justify-between items-start">
          <p className="text-sm font-medium text-gray-500">Remaining Credits</p>
          <Tooltip text="Refresh credits data">
            <button className="text-gray-400 hover:text-gray-600">
              <RefreshIcon className="w-5 h-5" />
            </button>
          </Tooltip>
        </div>
        <div className="mt-2">
          <p className="text-4xl font-bold text-gray-900">$5,678</p>
          <p className="text-sm text-green-600 font-semibold">+12% from last month</p>
        </div>
        <div className="mt-4 text-right">
          <a href="#" className="text-sm font-semibold text-red-500 hover:text-red-600">Add Credits</a>
        </div>
      </div>
    </div>
  </section>
);

const ServiceToggle: React.FC<{ title: string; initialStatus: 'Active' | 'Inactive' }> = ({ title, initialStatus }) => {
    const [status, setStatus] = useState(initialStatus);
    const isActive = status === 'Active';

    const handleToggle = () => {
        setStatus(prev => prev === 'Active' ? 'Inactive' : 'Active');
    };

    return (
        <div className="bg-white p-6 rounded-xl border border-gray-200">
            <div className="flex justify-between items-center">
                <div>
                    <p className="font-semibold text-gray-900">{title}</p>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                        {status}
                    </span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" checked={isActive} onChange={handleToggle} className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-500"></div>
                </label>
            </div>
        </div>
    );
}


const ActiveServices: React.FC = () => (
    <section className="mt-8">
        <h2 className="text-xl font-semibold text-gray-800">Active Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
            <ServiceToggle title="Text Generation" initialStatus="Active" />
            <ServiceToggle title="Image Generation" initialStatus="Inactive" />
            <ServiceToggle title="Audio Transcription" initialStatus="Active" />
        </div>
    </section>
);

const BillingHistory: React.FC = () => {
  const billingData = [
    { date: '2023-08-15', description: 'Monthly Subscription', amount: '$99.00', status: 'Paid', invoice: 'PDF' },
    { date: '2023-07-15', description: 'Monthly Subscription', amount: '$99.00', status: 'Paid', invoice: 'PDF' },
    { date: '2023-07-05', description: 'Credit Purchase', amount: '$50.00', status: 'Paid', invoice: 'PDF' },
    { date: '2023-06-15', description: 'Monthly Subscription', amount: '$99.00', status: 'Paid', invoice: 'PDF' },
  ];

  return (
    <section className="mt-8">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800">Billing History</h2>
        <Tooltip text="Download all invoices as PDF">
          <button className="flex items-center gap-2 text-red-500 font-semibold text-sm hover:text-red-600">
            <DownloadIcon className="w-5 h-5" />
            Download All
          </button>
        </Tooltip>
      </div>
      <div className="mt-4 bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-sm text-left text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 font-medium">Date</th>
              <th scope="col" className="px-6 py-3 font-medium">Description</th>
              <th scope="col" className="px-6 py-3 font-medium">Amount</th>
              <th scope="col" className="px-6 py-3 font-medium">Status</th>
              <th scope="col" className="px-6 py-3 font-medium">Invoice</th>
            </tr>
          </thead>
          <tbody>
            {billingData.map((item, index) => (
              <tr key={index} className="bg-white border-t border-gray-200">
                <td className="px-6 py-4">{item.date}</td>
                <td className="px-6 py-4 font-medium text-gray-900">{item.description}</td>
                <td className="px-6 py-4">{item.amount}</td>
                <td className="px-6 py-4">
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">{item.status}</span>
                </td>
                <td className="px-6 py-4">
                  <a href="#" className="font-medium text-red-500 hover:underline">{item.invoice}</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

const DashboardPage: React.FC = () => {
  return (
    <div className="p-8">
      <DashboardHeader />
      <UsageOverview />
      <ActiveServices />
      <BillingHistory />
    </div>
  );
};

export default DashboardPage;