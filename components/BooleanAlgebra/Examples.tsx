
import React from 'react';
import Card from '../shared/Card';
import { useTranslate } from '../../hooks/useTranslate';
import { ShieldAlert, Key, MousePointerClick } from 'lucide-react';

const BooleanAlgebraExamples: React.FC = () => {
  const { t, t_obj } = useTranslate();
  const variables = t_obj<Record<string, string>>('booleanAlgebra.examples.variables');

  return (
    <Card>
      <div className="flex items-center gap-3 mb-4">
         <div className="p-3 bg-indigo-100 dark:bg-indigo-900/50 rounded-full text-indigo-600 dark:text-indigo-400">
            <ShieldAlert size={28} />
         </div>
         <h1 className="text-3xl font-bold">{t('booleanAlgebra.examples.title')}</h1>
      </div>
      <p className="mb-8 text-slate-600 dark:text-slate-400 text-lg">
        {t('booleanAlgebra.examples.description')}
      </p>
      
      <div className="space-y-8">
        {/* Scenario Section */}
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-100 dark:border-slate-700">
             <h2 className="text-xl font-semibold mb-2 text-slate-800 dark:text-slate-200">{t('booleanAlgebra.examples.scenarioTitle')}</h2>
             <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{t('booleanAlgebra.examples.scenario')}</p>
        </div>

        {/* Variables Section */}
        <div className="grid md:grid-cols-2 gap-6">
            <div>
                <h2 className="text-xl font-semibold mb-4 text-slate-800 dark:text-slate-200">{t('booleanAlgebra.examples.variablesTitle')}</h2>
                <ul className="space-y-3">
                    {variables && Object.values(variables).map((v, i) => (
                        <li key={i} className="flex items-center p-3 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700">
                            <Key size={18} className="mr-3 text-indigo-500" />
                            <span className="font-mono text-sm sm:text-base">{v}</span>
                        </li>
                    ))}
                </ul>
            </div>
             <div>
                <h2 className="text-xl font-semibold mb-4 text-slate-800 dark:text-slate-200">{t('booleanAlgebra.examples.logicTitle')}</h2>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 h-full flex flex-col justify-center">
                    <p className="mb-4 text-slate-600 dark:text-slate-300">{t('booleanAlgebra.examples.logic')}</p>
                    <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-700 text-center">
                        <span className="block text-sm text-slate-500 dark:text-slate-400 mb-2">Boolean Expression</span>
                        <code className="text-2xl font-bold font-mono text-indigo-600 dark:text-indigo-400 tracking-wider block p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded">
                            {t('booleanAlgebra.examples.expression')}
                        </code>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </Card>
  );
};

export default BooleanAlgebraExamples;