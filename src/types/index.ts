export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'member';
  avatar?: string;
}

export interface TimeEntry {
  id: string;
  userId: string;
  projectId: string;
  taskId?: string;
  description: string;
  startTime: string;
  endTime?: string;
  duration: number; // in seconds
  isRunning: boolean;
  tags: string[];
  billable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  name: string;
  clientId?: string;
  description: string;
  color: string;
  status: 'active' | 'archived' | 'completed';
  budget?: number;
  budgetType?: 'hours' | 'money';
  hourlyRate?: number;
  startDate?: string;
  endDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  projectId: string;
  name: string;
  description?: string;
  status: 'todo' | 'in-progress' | 'review' | 'done';
  assigneeId?: string;
  dueDate?: string;
  estimatedHours?: number;
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  updatedAt: string;
}

export interface Client {
  id: string;
  name: string;
  contactName?: string;
  email?: string;
  phone?: string;
  address?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Team {
  id: string;
  name: string;
  description?: string;
  members: string[]; // user IDs
  createdAt: string;
  updatedAt: string;
}

export interface Report {
  id: string;
  name: string;
  type: 'time' | 'project' | 'team' | 'client';
  filters: Record<string, any>;
  dateRange: {
    start: string;
    end: string;
  };
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface Dashboard {
  id: string;
  name: string;
  widgets: Widget[];
  layout: any;
  userId: string;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Widget {
  id: string;
  type: 'chart' | 'stats' | 'table' | 'calendar';
  title: string;
  dataSource: string;
  config: Record<string, any>;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  read: boolean;
  createdAt: string;
}