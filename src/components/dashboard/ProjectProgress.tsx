import React from 'react';

interface ProjectProgressProps {
  projects: {
    id: string;
    name: string;
    progress: number;
    color: string;
    dueDate?: string;
  }[];
}

const ProjectProgress: React.FC<ProjectProgressProps> = ({ projects }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-4">Project Progress</h3>
      
      <div className="space-y-4">
        {projects.map(project => (
          <div key={project.id}>
            <div className="flex justify-between items-center mb-1">
              <span className="font-medium">{project.name}</span>
              <span className="text-sm text-gray-500">
                {project.progress}%
                {project.dueDate && ` · Due ${project.dueDate}`}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div
                className="h-2.5 rounded-full"
                style={{
                  width: `${project.progress}%`,
                  backgroundColor: project.color,
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectProgress;