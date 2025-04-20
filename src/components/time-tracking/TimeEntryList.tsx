import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { format } from 'date-fns';
import { Play, Edit, Trash, DollarSign } from 'lucide-react';

const TimeEntryList: React.FC = () => {
  const { entries } = useSelector((state: RootState) => state.timeEntries);
  const projects = useSelector((state: RootState) => state.projects.projects);
  
  // Group entries by date
  const groupedEntries = entries.reduce((groups, entry) => {
    const date = format(new Date(entry.startTime), 'yyyy-MM-dd');
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(entry);
    return groups;
  }, {} as Record<string, typeof entries>);

  // Sort dates in descending order
  const sortedDates = Object.keys(groupedEntries).sort((a, b) => 
    new Date(b).getTime() - new Date(a).getTime()
  );

  const getProjectName = (projectId: string) => {
    const project = projects.find(p => p.id === projectId);
    return project ? project.name : 'Unknown Project';
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mt-6">
      <h2 className="text-xl font-semibold mb-4">Recent Time Entries</h2>
      
      {sortedDates.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p>No time entries yet. Start tracking your time!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {sortedDates.map(date => (
            <div key={date}>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium text-gray-700">
                  {format(new Date(date), 'EEEE, MMMM d, yyyy')}
                </h3>
                <span className="text-sm text-gray-500">
                  Total: {formatDuration(
                    groupedEntries[date].reduce((total, entry) => total + entry.duration, 0)
                  )}
                </span>
              </div>
              
              <div className="space-y-2">
                {groupedEntries[date].map(entry => (
                  <div 
                    key={entry.id} 
                    className="flex items-center justify-between p-3 border border-gray-200 rounded-md hover:bg-gray-50"
                  >
                    <div className="flex-1">
                      <div className="flex items-center">
                        <div 
                          className="w-3 h-3 rounded-full mr-3" 
                          style={{ backgroundColor: projects.find(p => p.id === entry.projectId)?.color || '#9CA3AF' }}
                        />
                        <div>
                          <p className="font-medium">{entry.description}</p>
                          <p className="text-sm text-gray-500">{getProjectName(entry.projectId)}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {entry.tags.length > 0 && (
                        <div className="flex space-x-1">
                          {entry.tags.slice(0, 2).map(tag => (
                            <span key={tag} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                              {tag}
                            </span>
                          ))}
                          {entry.tags.length > 2 && (
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full">
                              +{entry.tags.length - 2}
                            </span>
                          )}
                        </div>
                      )}
                      
                      {entry.billable && (
                        <DollarSign size={16} className="text-green-500" />
                      )}
                      
                      <span className="font-mono">
                        {formatDuration(entry.duration)}
                      </span>
                      
                      <div className="flex space-x-1">
                        <button className="p-1 text-gray-400 hover:text-blue-500">
                          <Play size={16} />
                        </button>
                        <button className="p-1 text-gray-400 hover:text-blue-500">
                          <Edit size={16} />
                        </button>
                        <button className="p-1 text-gray-400 hover:text-red-500">
                          <Trash size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TimeEntryList;