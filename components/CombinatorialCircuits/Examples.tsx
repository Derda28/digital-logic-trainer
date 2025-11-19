
import React from 'react';
import Card from '../shared/Card';
import { useTranslate } from '../../hooks/useTranslate';
import { Music, GitMerge } from 'lucide-react';

const CombinatorialCircuitsExamples: React.FC = () => {
  const { t } = useTranslate();

  return (
    <Card>
      <div className="flex items-center gap-3 mb-4">
         <div className="p-3 bg-indigo-100 dark:bg-indigo-900/50 rounded-full text-indigo-600 dark:text-indigo-400">
            <Music size={28} />
         </div>
         <h1 className="text-3xl font-bold">{t('combinatorialCircuits.examples.title')}</h1>
      </div>
      <p className="mb-8 text-slate-600 dark:text-slate-400 text-lg">
        {t('combinatorialCircuits.examples.description')}
      </p>
      
      <div className="space-y-8">
         {/* Scenario */}
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-100 dark:border-slate-700 relative overflow-hidden">
             <div className="absolute right-0 top-0 p-6 opacity-5 dark:opacity-10">
                 <GitMerge size={120} />
             </div>
             <h2 className="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-200 relative z-10">
                {t('combinatorialCircuits.examples.scenarioTitle')}
             </h2>
             <p className="text-slate-600 dark:text-slate-300 leading-relaxed relative z-10">{t('combinatorialCircuits.examples.scenario')}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
             {/* Analogy */}
            <div className="p-6 border border-slate-200 dark:border-slate-700 rounded-xl hover:shadow-md transition-shadow">
                 <h3 className="text-lg font-semibold mb-3 text-slate-800 dark:text-slate-200">{t('combinatorialCircuits.examples.analogyTitle')}</h3>
                 <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t('combinatorialCircuits.examples.analogy')}
                 </p>
            </div>

            {/* Logic */}
            <div className="p-6 bg-slate-900 text-white rounded-xl shadow-lg">
                 <h3 className="text-lg font-semibold mb-3 text-indigo-300">{t('combinatorialCircuits.examples.logicTitle')}</h3>
                 <p className="text-slate-300 mb-6 text-sm">
                    {t('combinatorialCircuits.examples.logic')}
                 </p>
                 <div className="pt-4 border-t border-slate-700">
                    <code className="font-mono text-xl font-bold text-green-400 block text-center">
                        {t('combinatorialCircuits.examples.expression')}
                    </code>
                 </div>
            </div>
        </div>
      </div>
    </Card>
  );
};

export default CombinatorialCircuitsExamples;