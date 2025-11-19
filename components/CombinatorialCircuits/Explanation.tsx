
import React from 'react';
import Card from '../shared/Card';
import { useTranslate } from '../../hooks/useTranslate';

const CombinatorialCircuitsExplanation: React.FC = () => {
  const { t, t_obj } = useTranslate();
  const components = t_obj<Record<string, string>>('combinatorialCircuits.explanation.components');

  return (
    <Card>
      <h1 className="text-3xl font-bold mb-4">{t('combinatorialCircuits.explanation.title')}</h1>
      <p className="mb-6 text-slate-600 dark:text-slate-400">
        {t('combinatorialCircuits.explanation.description')}
      </p>
      
      <h2 className="text-2xl font-semibold mb-3">{t('combinatorialCircuits.explanation.componentsTitle')}</h2>
      <div className="space-y-4">
        {components && Object.values(components).map((compHtml, index) => (
          <div key={index} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700">
            <p dangerouslySetInnerHTML={{ __html: compHtml }} />
          </div>
        ))}
      </div>
    </Card>
  );
};

export default CombinatorialCircuitsExplanation;
