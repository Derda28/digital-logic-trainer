
import React from 'react';
import Card from '../shared/Card';
import { useTranslate } from '../../hooks/useTranslate';
import { Users, Vote, ArrowRight } from 'lucide-react';

const KVMapsExamples: React.FC = () => {
  const { t } = useTranslate();

  return (
    <Card>
      <div className="flex items-center gap-3 mb-4">
         <div className="p-3 bg-indigo-100 dark:bg-indigo-900/50 rounded-full text-indigo-600 dark:text-indigo-400">
            <Vote size={28} />
         </div>
         <h1 className="text-3xl font-bold">{t('kvMaps.examples.title')}</h1>
      </div>
      <p className="mb-8 text-slate-600 dark:text-slate-400 text-lg">
        {t('kvMaps.examples.description')}
      </p>
      
      <div className="space-y-8">
         {/* Scenario */}
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-100 dark:border-slate-700">
             <h2 className="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-200 flex items-center gap-2">
                <Users className="text-indigo-500" size={20}/>
                {t('kvMaps.examples.scenarioTitle')}
             </h2>
             <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{t('kvMaps.examples.scenario')}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
            {/* Analysis */}
            <div className="space-y-6">
                 <div>
                    <h3 className="text-lg font-semibold mb-2 text-slate-800 dark:text-slate-200">{t('kvMaps.examples.analysisTitle')}</h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-2">{t('kvMaps.examples.analysis')}</p>
                    <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200 rounded-md text-sm font-mono border border-yellow-100 dark:border-yellow-900/30">
                        {t('kvMaps.examples.minterms')}
                    </div>
                 </div>
            </div>

             {/* Simplification */}
            <div className="bg-indigo-50 dark:bg-indigo-900/10 p-6 rounded-xl border border-indigo-100 dark:border-indigo-900/30">
                <h3 className="text-lg font-semibold mb-3 text-indigo-900 dark:text-indigo-100">{t('kvMaps.examples.simplificationTitle')}</h3>
                 <p className="text-indigo-800 dark:text-indigo-200 mb-6 text-sm leading-relaxed">
                    {t('kvMaps.examples.simplification')}
                 </p>
                 <div className="flex items-center p-4 bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-indigo-100 dark:border-indigo-900/50">
                    <ArrowRight className="mr-3 text-indigo-500" />
                    <span className="font-mono font-bold text-lg text-slate-800 dark:text-slate-200">
                        {t('kvMaps.examples.result')}
                    </span>
                 </div>
            </div>
        </div>
      </div>
    </Card>
  );
};

export default KVMapsExamples;