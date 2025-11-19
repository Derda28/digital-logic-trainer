
import React from 'react';
import Card from '../shared/Card';
import { useTranslate } from '../../hooks/useTranslate';
import { RotateCw, Lock, Unlock } from 'lucide-react';

const AutomataExamples: React.FC = () => {
  const { t } = useTranslate();

  return (
    <Card>
      <div className="flex items-center gap-3 mb-4">
         <div className="p-3 bg-indigo-100 dark:bg-indigo-900/50 rounded-full text-indigo-600 dark:text-indigo-400">
            <RotateCw size={28} />
         </div>
         <h1 className="text-3xl font-bold">{t('automata.examples.title')}</h1>
      </div>
      <p className="mb-8 text-slate-600 dark:text-slate-400 text-lg">
        {t('automata.examples.description')}
      </p>
      
      <div className="space-y-8">
        {/* Scenario */}
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-100 dark:border-slate-700">
             <h2 className="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-200">
                {t('automata.examples.scenarioTitle')}
             </h2>
             <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{t('automata.examples.scenario')}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
            {/* States Description */}
            <div className="space-y-6">
                 <div className="p-6 border border-slate-200 dark:border-slate-700 rounded-xl h-full">
                    <h3 className="text-lg font-semibold mb-4 text-slate-800 dark:text-slate-200">{t('automata.examples.statesTitle')}</h3>
                    <div className="space-y-4">
                        <div className="flex items-start gap-3">
                            <div className="mt-1 p-2 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full"><Lock size={16} /></div>
                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed" dangerouslySetInnerHTML={{__html: t('automata.examples.states').split('<br/>')[0]}} />
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="mt-1 p-2 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full"><Unlock size={16} /></div>
                            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed" dangerouslySetInnerHTML={{__html: t('automata.examples.states').split('<br/>')[1]}} />
                        </div>
                    </div>
                 </div>
            </div>

             {/* Visual Diagram (Static representation using CSS/Divs) */}
            <div className="bg-indigo-50 dark:bg-indigo-900/10 p-6 rounded-xl border border-indigo-100 dark:border-indigo-900/30 flex flex-col items-center justify-center relative">
                <h3 className="absolute top-4 left-6 text-lg font-semibold text-indigo-900 dark:text-indigo-100">{t('automata.examples.diagram')}</h3>
                
                <div className="flex justify-between w-full max-w-md mt-8">
                    {/* Locked State */}
                    <div className="w-24 h-24 rounded-full border-4 border-red-400 flex flex-col items-center justify-center bg-white dark:bg-slate-800 z-10">
                        <Lock className="text-red-500 mb-1" size={24} />
                        <span className="text-xs font-bold text-red-600">LOCKED</span>
                    </div>

                    {/* Unlocked State */}
                    <div className="w-24 h-24 rounded-full border-4 border-green-400 flex flex-col items-center justify-center bg-white dark:bg-slate-800 z-10">
                        <Unlock className="text-green-500 mb-1" size={24} />
                        <span className="text-xs font-bold text-green-600">UNLOCKED</span>
                    </div>
                </div>

                {/* Arrows (Visual approximation) */}
                <div className="w-full max-w-xs h-12 border-t-2 border-b-2 border-slate-300 dark:border-slate-600 relative -mt-12 mb-8">
                    <span className="absolute -top-3 left-1/3 text-xs font-mono bg-indigo-50 dark:bg-slate-900 px-1 text-slate-500">Coin</span>
                    <span className="absolute -bottom-3 left-1/3 text-xs font-mono bg-indigo-50 dark:bg-slate-900 px-1 text-slate-500">Push</span>
                </div>
                
                <p className="text-indigo-800 dark:text-indigo-200 mt-4 text-sm text-center italic">
                    {t('automata.examples.summary')}
                </p>
            </div>
        </div>
      </div>
    </Card>
  );
};

export default AutomataExamples;