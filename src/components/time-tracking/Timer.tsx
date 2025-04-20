import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { startTimer, stopTimer } from '../../store/slices/timeEntriesSlice';
import { useTimer } from '../../hooks/useTimer';
import { Play, Pause, Edit, Tag, DollarSign } from 'lucide-react';

const Timer: React.FC = () => {
  const dispatch = useDispatch();
  const { formattedTime, isRunning, activeEntry } = useTimer();
  const projects = useSelector((state: RootState) => state.projects.projects);
  const { user } = useSelector((state: RootState) => state.auth);
  
  const [description, setDescription] = useState('');
  const [selectedProject, setSelectedProject] = useState('');
  const [billable, setBillable] = useState(false);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');

  const handleStartTimer = () => {
    if (!user) return;
    
    dispatch(startTimer({
      userId: user.id,
      projectId: selectedProject || projects[0]?.id || '',
      description: description || 'Untitled',
      tags,
      billable,
    }));
  };

  const handleStopTimer = () => {
    dispatch(stopTimer());
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    setTags(tags.filter(t => t !== tag));
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Time Tracker</h2>
          <div className="text-3xl font-mono font-bold">{formattedTime}</div>
        </div>
        
        <div className="flex flex-col space-y-3">
          <input
            type="text"
            placeholder="What are you working on?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={isRunning}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          
          <div className="flex space-x-2">
            <select
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              disabled={isRunning}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select a project</option>
              {projects.map(project => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
            
            <button
              onClick={() => setBillable(!billable)}
              className={`p-2 rounded-md ${
                billable ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'
              }`}
              title="Toggle billable"
            >
              <DollarSign size={20} />
            </button>
            
            <button
              className="p-2 rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200"
              title="Edit details"
            >
              <Edit size={20} />
            </button>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="flex items-center flex-1 px-3 py-2 border border-gray-300 rounded-md">
              <Tag size={16} className="text-gray-400 mr-2" />
              <input
                type="text"
                placeholder="Add tags"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddTag()}
                className="flex-1 focus:outline-none"
              />
            </div>
            <button
              onClick={isRunning ? handleStopTimer : handleStartTimer}
              className={`px-4 py-2 rounded-md text-white font-medium flex items-center ${
                isRunning ? 'bg-red-500 hover:bg-red-600' : 'bg-blue-500 hover:bg-blue-600'
              }`}
            >
              {isRunning ? (
                <>
                  <Pause size={18} className="mr-2" /> Stop
                </>
              ) : (
                <>
                  <Play size={18} className="mr-2" /> Start
                </>
              )}
            </button>
          </div>
          
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {tags.map(tag => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded-full flex items-center"
                >
                  {tag}
                  <button
                    onClick={() => handleRemoveTag(tag)}
                    className="ml-1 text-blue-500 hover:text-blue-700"
                  >
                    &times;
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Timer;