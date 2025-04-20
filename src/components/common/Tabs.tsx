import React, { useState } from 'react';

interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  defaultTab?: string;
  onChange?: (tabId: string) => void;
  variant?: 'default' | 'pills' | 'underline';
}

const Tabs: React.FC<TabsProps> = ({
  tabs,
  defaultTab,
  onChange,
  variant = 'default',
}) => {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    if (onChange) {
      onChange(tabId);
    }
  };

  const getTabStyles = (tabId: string) => {
    const isActive = activeTab === tabId;

    switch (variant) {
      case 'pills':
        return isActive
          ? 'bg-blue-100 text-blue-700 font-medium'
          : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100';
      case 'underline':
        return isActive
          ? 'text-blue-600 border-b-2 border-blue-600 font-medium'
          : 'text-gray-500 hover:text-gray-700 border-b-2 border-transparent hover:border-gray-300';
      default:
        return isActive
          ? 'border-b-2 border-blue-600 text-blue-600 font-medium'
          : 'border-b-2 border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300';
    }
  };

  return (
    <div>
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`${getTabStyles(tab.id)} py-2 px-1 ${
                variant === 'pills' ? 'rounded-md px-3' : ''
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="mt-4">
        {tabs.find((tab) => tab.id === activeTab)?.content}
      </div>
    </div>
  );
};

export default Tabs;