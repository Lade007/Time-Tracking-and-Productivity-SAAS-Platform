import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import { RootState } from '../../store';
import { toggleSidebar } from '../../store/slices/uiSlice';
import { 
  Clock, 
  LayoutDashboard, 
  Briefcase, 
  CheckSquare, 
  Users, 
  BarChart, 
  Settings, 
  ChevronLeft, 
  Building, 
  Calendar,
  Lightbulb,
  MessageSquare
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const { sidebarOpen } = useSelector((state: RootState) => state.ui);
  const { user } = useSelector((state: RootState) => state.auth);

  const navItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
    { name: 'Time Tracking', icon: <Clock size={20} />, path: '/time-tracking' },
    { name: 'Projects', icon: <Briefcase size={20} />, path: '/projects' },
    { name: 'Tasks', icon: <CheckSquare size={20} />, path: '/tasks' },
    { name: 'Teams', icon: <Users size={20} />, path: '/teams' },
    { name: 'Clients', icon: <Building size={20} />, path: '/clients' },
    { name: 'Calendar', icon: <Calendar size={20} />, path: '/calendar' },
    { name: 'Reports', icon: <BarChart size={20} />, path: '/reports' },
    { name: 'Insights', icon: <Lightbulb size={20} />, path: '/insights' },
    { name: 'Messages', icon: <MessageSquare size={20} />, path: '/messages' },
    { name: 'Settings', icon: <Settings size={20} />, path: '/settings' },
  ];

  return (
    <div className={`h-screen bg-gray-900 text-white transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-20'} fixed left-0 top-0 z-10`}>
      <div className="flex items-center justify-between h-16 px-4 border-b border-gray-800">
        <div className="flex items-center">
          <Clock className="text-blue-500" size={24} />
          {sidebarOpen && <span className="ml-2 text-xl font-bold">TimeFlow</span>}
        </div>
        <button 
          onClick={() => dispatch(toggleSidebar())}
          className="p-1 rounded-md hover:bg-gray-800"
        >
          <ChevronLeft size={20} className={`transform transition-transform ${sidebarOpen ? '' : 'rotate-180'}`} />
        </button>
      </div>

      <div className="py-4">
        <nav>
          <ul>
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className={`flex items-center px-4 py-3 ${
                    location.pathname === item.path
                      ? 'bg-gray-800 text-blue-400'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  } transition-colors duration-200`}
                >
                  <span className="inline-flex">{item.icon}</span>
                  {sidebarOpen && <span className="ml-3">{item.name}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {sidebarOpen && user && (
        <div className="absolute bottom-0 w-full p-4 border-t border-gray-800">
          <div className="flex items-center">
            <img
              src={user.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'}
              alt={user.name}
              className="w-10 h-10 rounded-full"
            />
            <div className="ml-3">
              <p className="text-sm font-medium">{user.name}</p>
              <p className="text-xs text-gray-400">{user.role}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;