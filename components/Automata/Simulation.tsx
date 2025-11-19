
import React, { useState } from 'react';
import Card from '../shared/Card';
import { useTranslate } from '../../hooks/useTranslate';
import SequenceDetector from './SequenceDetector';
import Builder from './Builder';

const AutomataSimulation: React.FC = () => {
  const { t } = useTranslate();
  const [activeTab, setActiveTab] = useState<'detector' | 'builder'>('detector');

  return (
    <Card>
      <div className="flex flex-col mb-6">
        <h1 className="text-3xl font-bold mb-4">{t('automata.simulation.title')}</h1>
        
        {/* Tabs */}
        <div className="flex space-x-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg w-fit self-start">
            <button
                onClick={() => setActiveTab('detector')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    activeTab === 'detector' 
                    ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' 
                    : 'text-slate-600 dark:text-slate-400 hover:text-indigo-600'
                }`}
            >
                {t('automata.simulation.tabs.detector')}
            </button>
            <button
                onClick={() => setActiveTab('builder')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    activeTab === 'builder' 
                    ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' 
                    : 'text-slate-600 dark:text-slate-400 hover:text-indigo-600'
                }`}
            >
                {t('automata.simulation.tabs.builder')}
            </button>
        </div>
      </div>

      {activeTab === 'detector' ? <SequenceDetector /> : <Builder />}
    </Card>
  );
};

export default AutomataSimulation;
