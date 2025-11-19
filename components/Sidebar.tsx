
import React, { useState, useEffect } from 'react';
import { Book, Code, Edit, ChevronDown, ChevronRight, Lightbulb } from 'lucide-react';
import type { ModuleData, ActiveView, TopicId, SubViewId } from '../types';
import { useTranslate } from '../hooks/useTranslate';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  navData: ModuleData;
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
}

const iconMap: { [key in SubViewId]: React.ElementType } = {
  explanation: Book,
  exercises: Edit,
  simulation: Code,
  examples: Lightbulb,
};

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, navData, activeView, setActiveView }) => {
  const [isModuleOpen, setModuleOpen] = useState(true);
  const [openTopicId, setOpenTopicId] = useState<TopicId | null>(activeView.topicId);
  const { t } = useTranslate();

  useEffect(() => {
    if (!isOpen) {
        setOpenTopicId(activeView.topicId);
    }
  }, [activeView.topicId, isOpen]);

  const handleTopicClick = (topicId: TopicId) => {
    setOpenTopicId(prev => (prev === topicId ? null : topicId));
  };

  const handleSubViewClick = (topicId: TopicId, subViewId: SubViewId) => {
    setActiveView({ topicId, subViewId });
    if (window.innerWidth < 1024) {
        onClose();
    }
  };

  return (
    <>
      <aside
        className={`fixed top-0 left-0 z-50 w-64 h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Sidebar"
      >
        <div className="flex items-center h-16 px-4 border-b border-slate-200 dark:border-slate-800">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
              {t('sidebar.title')}
          </h1>
        </div>
        <nav className="p-2">
          <ul className="space-y-1">
            <li>
              <button
                onClick={() => setModuleOpen(!isModuleOpen)}
                className="w-full flex items-center justify-between text-left p-2 rounded-md transition-colors duration-200 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                aria-expanded={isModuleOpen}
              >
                <span className="text-lg font-semibold">{t(navData.titleKey)}</span>
                <ChevronDown
                  size={20}
                  className={`transform transition-transform duration-200 ${isModuleOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isModuleOpen && (
                <ul className="pl-2 mt-1 space-y-1">
                  {navData.topics.map((topic) => (
                    <li key={topic.id}>
                      <button
                        onClick={() => handleTopicClick(topic.id)}
                        className="w-full flex items-center justify-between text-left p-2 rounded-md transition-colors duration-200 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        aria-expanded={openTopicId === topic.id}
                      >
                        <span className="font-semibold">{t(topic.titleKey)}</span>
                        <ChevronRight
                          size={16}
                          className={`transform transition-transform duration-200 ${openTopicId === topic.id ? 'rotate-90' : ''}`}
                        />
                      </button>
                      {openTopicId === topic.id && (
                        <ul className="pl-4 mt-1 space-y-1">
                          {topic.subViews.map((subView) => {
                            const isActive = activeView.topicId === topic.id && activeView.subViewId === subView.id;
                            const Icon = iconMap[subView.id];
                            return (
                              <li key={subView.id}>
                                <button
                                  onClick={() => handleSubViewClick(topic.id, subView.id)}
                                  className={`w-full flex items-center text-left p-2 rounded-md transition-colors duration-200 text-sm ${
                                    isActive
                                      ? 'bg-indigo-50 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 font-medium'
                                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                                  }`}
                                >
                                  <Icon size={16} className="mr-3 flex-shrink-0" />
                                  <span>{t(subView.titleKey)}</span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </ul>
        </nav>
      </aside>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          aria-hidden="true"
        ></div>
      )}
    </>
  );
};

export default Sidebar;