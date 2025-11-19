
import React from 'react';
import Card from '../shared/Card';
import { useTranslate } from '../../hooks/useTranslate';
import { Timer, History, ArrowRight } from 'lucide-react';

const SequentialCircuitsExamples: React.FC = () => {
  const { t } = useTranslate();

  return (
    <Card>
      <div className="flex items-center gap-3 mb-4">
         <div className="p-3 bg-indigo-100 dark:bg-indigo-900/50 rounded-full text-indigo-600 dark:text-indigo-400">
            <Timer size={28} />
         </div>
         <h1 className="text-3xl font-bold">{t('sequentialCircuits.examples.title')}</h1>
      </div>
      <p className="mb-8 text-slate-600 dark:text-slate-400 text-lg">
        {t('sequentialCircuits.examples.description')}
      </p>
      
      <div className="space-y-8">
         {/* Scenario */}
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-100 dark:border-slate-700">
             <h2 className="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-200 flex items-center gap-2">
                <History className="text-indigo-500" size={20} />
                {t('sequentialCircuits.examples.scenarioTitle')}
             </h2>
             <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{t('sequentialCircuits.examples.scenario')}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
            {/* Analogy */}
            <div className="space-y-6">
                 <div className="p-6 border border-slate-200 dark:border-slate-700 rounded-xl">
                    <h3 className="text-lg font-semibold mb-2 text-slate-800 dark:text-slate-200">{t('sequentialCircuits.examples.analogyTitle')}</h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-4">{t('sequentialCircuits.examples.analogy')}</p>
                     <div className="flex items-center justify-center space-x-2 mt-4 text-sm font-mono font-bold text-slate-500 dark:text-slate-400">
                        <div className="px-3 py-1 bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 rounded">GREEN</div>
                        <ArrowRight size={16} />
                        <div className="px-3 py-1 bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300 rounded">YELLOW</div>
                        <ArrowRight size={16} />
                        <div className="px-3 py-1 bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300 rounded">RED</div>
                    </div>
                 </div>
            </div>

             {/* Logic */}
            <div className="bg-indigo-50 dark:bg-indigo-900/10 p-6 rounded-xl border border-indigo-100 dark:border-indigo-900/30">
                <h3 className="text-lg font-semibold mb-3 text-indigo-900 dark:text-indigo-100">{t('sequentialCircuits.examples.logicTitle')}</h3>
                 <p className="text-indigo-800 dark:text-indigo-200 mb-6 text-sm leading-relaxed">
                    {t('sequentialCircuits.examples.logic')}
                 </p>
                 <div className="pt-4 border-t border-indigo-200 dark:border-indigo-800 text-center">
                    <code className="font-mono text-lg font-bold text-indigo-600 dark:text-indigo-400">
                        {t('sequentialCircuits.examples.expression')}
                    </code>
                 </div>
            </div>
        </div>
      </div>
    </Card>
  );
};

export default SequentialCircuitsExamples;