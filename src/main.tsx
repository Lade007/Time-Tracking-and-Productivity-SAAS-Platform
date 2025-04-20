import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Mock data for development
import { store } from './store';
import { loginSuccess } from './store/slices/authSlice';
import { addProject } from './store/slices/projectsSlice';
import { addClient } from './store/slices/clientsSlice';
import { addTeam } from './store/slices/teamsSlice';
import { startTimer, updateEntry } from './store/slices/timeEntriesSlice';

// Initialize with mock data for development
const initMockData = () => {
  // Mock user
  store.dispatch(loginSuccess({
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  }));

  // Mock clients
  store.dispatch(addClient({
    name: 'Acme Corporation',
    contactName: 'Jane Smith',
    email: 'jane@acme.com',
    phone: '(555) 123-4567',
  }));

  store.dispatch(addClient({
    name: 'Globex Industries',
    contactName: 'Robert Johnson',
    email: 'robert@globex.com',
    phone: '(555) 987-6543',
  }));

  // Mock projects
  store.dispatch(addProject({
    name: 'Website Redesign',
    clientId: '1',
    description: 'Complete overhaul of the company website with new branding',
    color: '#3B82F6',
    status: 'active',
    budget: 120,
    budgetType: 'hours',
    hourlyRate: 150,
    startDate: '2023-06-01',
    endDate: '2023-07-30',
  }));

  store.dispatch(addProject({
    name: 'Mobile App Development',
    clientId: '2',
    description: 'Building a new mobile application for iOS and Android',
    color: '#EF4444',
    status: 'active',
    budget: 200,
    budgetType: 'hours',
    hourlyRate: 175,
    startDate: '2023-05-15',
    endDate: '2023-08-30',
  }));

  store.dispatch(addProject({
    name: 'Marketing Campaign',
    clientId: '1',
    description: 'Q3 digital marketing campaign for new product launch',
    color: '#10B981',
    status: 'active',
    budget: 80,
    budgetType: 'hours',
    hourlyRate: 125,
    startDate: '2023-06-15',
    endDate: '2023-07-15',
  }));

  store.dispatch(addProject({
    name: 'Internal Tools',
    clientId: '2',
    description: 'Development of internal productivity tools',
    color: '#F59E0B',
    status: 'active',
    budget: 150,
    budgetType: 'hours',
    hourlyRate: 150,
    startDate: '2023-04-01',
    endDate: '2023-09-30',
  }));

  // Mock teams
  store.dispatch(addTeam({
    name: 'Design Team',
    description: 'UI/UX and graphic design team',
    members: ['1', '2', '3'],
  }));

  store.dispatch(addTeam({
    name: 'Development Team',
    description: 'Software engineers and developers',
    members: ['1', '4', '5', '6'],
  }));

  // Mock time entries
  const userId = '1';
  const now = new Date();
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  
  // Add completed time entries using proper Redux actions
  store.dispatch(startTimer({
    userId,
    projectId: '1',
    description: 'Homepage design',
    tags: ['design', 'ui'],
    billable: true,
  }));
  
  const entry1StartTime = yesterday.toISOString();
  const entry1EndTime = new Date(yesterday.getTime() + 3 * 60 * 60 * 1000).toISOString();
  store.dispatch(updateEntry({
    id: '0',
    startTime: entry1StartTime,
    endTime: entry1EndTime,
    duration: 3 * 60 * 60,
    isRunning: false,
  }));
  
  store.dispatch(startTimer({
    userId,
    projectId: '2',
    description: 'API integration',
    tags: ['development', 'backend'],
    billable: true,
  }));
  
  const entry2StartTime = yesterday.toISOString();
  const entry2EndTime = new Date(yesterday.getTime() + 2.5 * 60 * 60 * 1000).toISOString();
  store.dispatch(updateEntry({
    id: '1',
    startTime: entry2StartTime,
    endTime: entry2EndTime,
    duration: 2.5 * 60 * 60,
    isRunning: false,
  }));
  
  store.dispatch(startTimer({
    userId,
    projectId: '3',
    description: 'Content strategy meeting',
    tags: ['meeting', 'planning'],
    billable: false,
  }));
  
  const entry3StartTime = new Date(now.getTime() - 4 * 60 * 60 * 1000).toISOString();
  const entry3EndTime = new Date(now.getTime() - 3 * 60 * 60 * 1000).toISOString();
  store.dispatch(updateEntry({
    id: '2',
    startTime: entry3StartTime,
    endTime: entry3EndTime,
    duration: 1 * 60 * 60,
    isRunning: false,
  }));
};

// Initialize mock data in development
initMockData();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);