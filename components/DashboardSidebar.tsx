import React from 'react';
import { cn } from '../lib/utils';
import { DashboardIcon, ApiKeyIcon, BookOpenIcon, PlaygroundIcon, CommunityIcon, CogIcon } from './Icons';
import Tooltip from './Tooltip';

interface DashboardSidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  viewName: string;
  activeView: string;
  onClick: (view: string) => void;
}> = ({ icon, label, viewName, activeView, onClick }) => {
  const isActive = activeView === viewName;
  return (
    <li>
      <button
        onClick={() => onClick(viewName)}
        className={cn(
          'w-full flex items-center p-2.5 rounded-lg text-left transition-colors duration-200 text-sm gap-3',
          isActive
            ? 'text-red-500 font-semibold'
            : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
        )}
      >
        <Tooltip text={label}>
          <span className={cn(isActive ? 'text-red-500' : 'text-gray-400')}>{icon}</span>
        </Tooltip>
        <span>{label}</span>
      </button>
    </li>
  );
};

const DashboardSidebar: React.FC<DashboardSidebarProps> = ({ activeView, setActiveView }) => {

  const navItems = [
    { view: 'dashboard', label: 'Dashboard', icon: <DashboardIcon className="w-5 h-5" /> },
    { view: 'api-keys', label: 'API Keys', icon: <ApiKeyIcon className="w-5 h-5" /> },
    { view: 'docs', label: 'Docs', icon: <BookOpenIcon className="w-5 h-5" /> },
    { view: 'playground', label: 'Playground', icon: <PlaygroundIcon className="w-5 h-5" /> },
    { view: 'community', label: 'Community', icon: <CommunityIcon className="w-5 h-5" /> },
  ];
  
  const bottomNavItems = [
      { view: 'settings', label: 'Settings', icon: <CogIcon className="w-5 h-5" /> },
  ];

  const logoSvg = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZG9taW5hbnQtYmFzZWxpbmU9ImNlbnRyYWwiIHRleHQtYW5jaGyPSJtaWRkbGUiIGZvbnQtc2l6ZT0iODAiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjRjQzRjQzIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiI+QTwvdGV4dD48L3N2Zz4=';


  return (
    <aside className="w-[270px] bg-white border-r border-gray-200 flex flex-col p-4">
      <div className="flex items-center gap-2 mb-8 px-2">
        <img src={logoSvg} alt="Logo" className="w-8 h-8"/>
        <h1 className="text-2xl font-bold text-gray-800">AIONUS</h1>
      </div>
      
      <nav className="flex-grow">
        <ul className="space-y-1.5">
          {navItems.map(item => (
            <NavItem
              key={item.view}
              icon={item.icon}
              label={item.label}
              viewName={item.view}
              activeView={activeView}
              onClick={setActiveView}
            />
          ))}
        </ul>
      </nav>

      <div>
         <ul className="space-y-1.5 border-t border-gray-200 pt-4">
            {bottomNavItems.map(item => (
                <NavItem
                key={item.view}
                icon={item.icon}
                label={item.label}
                viewName={item.view}
                activeView={activeView}
                onClick={setActiveView}
                />
            ))}
             <li>
                <div className="w-full flex items-center justify-between p-2.5">
                    <span className="text-gray-500 text-sm font-medium">Dark Mode</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" value="" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-500"></div>
                    </label>
                </div>
            </li>
        </ul>
      </div>
    </aside>
  );
};

export default DashboardSidebar;