import React from 'react';
import Timer from '../components/time-tracking/Timer';
import TimeEntryList from '../components/time-tracking/TimeEntryList';

const TimeTracking: React.FC = () => {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Time Tracking</h1>
        <p className="text-gray-600">Track your time and boost your productivity.</p>
      </div>

      <Timer />
      <TimeEntryList />
    </div>
  );
};

export default TimeTracking;