import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { openModal } from '../../store/slices/uiSlice';
import { Bell, Search, HelpCircle, Settings } from 'lucide-react';

const Header: React.FC = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);
  const { unreadCount } = useSelector((state: RootState) => state.notifications);
  const { sidebarOpen } = useSelector((state: RootState) => state.ui);

  return (
    <header className={`fixed top-0 right-0 h-16 bg-white border-b border-gray-200 z-10 transition-all duration-300 ${sidebarOpen ? 'left-64' : 'left-20'}`}>
      <div className="h-full px-4 flex items-center justify-between">
        <div className="flex items-center">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button 
            className="p-2 rounded-full hover:bg-gray-100 relative"
            onClick={() => dispatch(openModal('notifications'))}
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-0 right-0 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 rounded-full">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>
          
          <button className="p-2 rounded-full hover:bg-gray-100">
            <HelpCircle size={20} />
          </button>
          
          <button className="p-2 rounded-full hover:bg-gray-100">
            <Settings size={20} />
          </button>
          
          {user && (
            <div className="flex items-center">
              <img
                src={user.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'}
                alt={user.name}
                className="w-8 h-8 rounded-full"
              />
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;