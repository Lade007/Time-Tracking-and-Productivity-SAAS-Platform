import React from 'react';
import { Clock, Briefcase, Users, BarChart } from 'lucide-react';
import StatCard from '../components/dashboard/StatCard';
import TimeDistributionChart from '../components/dashboard/TimeDistributionChart';
import ProductivityChart from '../components/dashboard/ProductivityChart';
import ProjectProgress from '../components/dashboard/ProjectProgress';
import TeamActivity from '../components/dashboard/TeamActivity';

const Dashboard: React.FC = () => {
  // Mock data for time distribution chart
  const timeDistributionData = {
    labels: ['Website Redesign', 'Mobile App', 'Marketing Campaign', 'Internal Tools', 'Other'],
    datasets: [
      {
        data: [12, 19, 8, 15, 5],
        backgroundColor: [
          'rgba(54, 162, 235, 0.7)',
          'rgba(255, 99, 132, 0.7)',
          'rgba(255, 206, 86, 0.7)',
          'rgba(75, 192, 192, 0.7)',
          'rgba(153, 102, 255, 0.7)',
        ],
        borderColor: [
          'rgba(54, 162, 235, 1)',
          'rgba(255, 99, 132, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  // Mock data for productivity chart
  const productivityData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'This Week',
        data: [7.5, 8.2, 6.5, 9.0, 7.8, 3.2, 1.5],
        borderColor: 'rgba(54, 162, 235, 1)',
        backgroundColor: 'rgba(54, 162, 235, 0.2)',
        tension: 0.4,
      },
      {
        label: 'Last Week',
        data: [6.8, 7.5, 8.0, 8.2, 7.0, 4.5, 2.0],
        borderColor: 'rgba(153, 102, 255, 1)',
        backgroundColor: 'rgba(153, 102, 255, 0.2)',
        tension: 0.4,
      },
    ],
  };

  // Mock data for project progress
  const projectProgressData = [
    {
      id: '1',
      name: 'Website Redesign',
      progress: 75,
      color: '#3B82F6',
      dueDate: 'Jun 30',
    },
    {
      id: '2',
      name: 'Mobile App Development',
      progress: 45,
      color: '#EF4444',
      dueDate: 'Jul 15',
    },
    {
      id: '3',
      name: 'Marketing Campaign',
      progress: 90,
      color: '#10B981',
      dueDate: 'Jun 22',
    },
    {
      id: '4',
      name: 'Internal Tools',
      progress: 30,
      color: '#F59E0B',
    },
  ];

  // Mock data for team activity
  const teamActivityData = [
    {
      id: '1',
      user: {
        name: 'Jane Cooper',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      },
      action: 'completed task "Design homepage" in',
      project: 'Website Redesign',
      time: '2 hours ago',
    },
    {
      id: '2',
      user: {
        name: 'Michael Foster',
        avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      },
      action: 'started timer for',
      project: 'Mobile App Development',
      time: '3 hours ago',
    },
    {
      id: '3',
      user: {
        name: 'Dries Vincent',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      },
      action: 'added a new task "Implement analytics"',
      time: '5 hours ago',
    },
    {
      id: '4',
      user: {
        name: 'Lindsay Walton',
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
      },
      action: 'commented on',
      project: 'Marketing Campaign',
      time: 'Yesterday at 2:34 PM',
    },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's an overview of your productivity.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard
          title="Hours Tracked This Week"
          value="32.5h"
          icon={<Clock size={24} />}
          change={{ value: 12, isPositive: true }}
          color="blue"
        />
        <StatCard
          title="Active Projects"
          value="8"
          icon={<Briefcase size={24} />}
          color="green"
        />
        <StatCard
          title="Team Utilization"
          value="87%"
          icon={<Users size={24} />}
          change={{ value: 5, isPositive: true }}
          color="purple"
        />
        <StatCard
          title="Billable Hours"
          value="24.5h"
          icon={<BarChart size={24} />}
          change={{ value: 3, isPositive: false }}
          color="orange"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <ProductivityChart data={productivityData} />
        <TimeDistributionChart data={timeDistributionData} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProjectProgress projects={projectProgressData} />
        <TeamActivity activities={teamActivityData} />
      </div>
    </div>
  );
};

export default Dashboard;