import React from 'react';

interface TeamActivityProps {
  activities: {
    id: string;
    user: {
      name: string;
      avatar: string;
    };
    action: string;
    project?: string;
    time: string;
  }[];
}

const TeamActivity: React.FC<TeamActivityProps> = ({ activities }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-4">Team Activity</h3>
      
      <div className="space-y-4">
        {activities.map(activity => (
          <div key={activity.id} className="flex items-start">
            <img
              src={activity.user.avatar}
              alt={activity.user.name}
              className="w-8 h-8 rounded-full mr-3"
            />
            <div>
              <p className="text-sm">
                <span className="font-medium">{activity.user.name}</span>{' '}
                {activity.action}
                {activity.project && (
                  <span className="font-medium"> {activity.project}</span>
                )}
              </p>
              <p className="text-xs text-gray-500">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
      
      <button className="mt-4 text-sm text-blue-600 hover:text-blue-800">
        View all activity
      </button>
    </div>
  );
};

export default TeamActivity;