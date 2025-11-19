
import React from 'react';
import Card from '../shared/Card';
import { useTranslate } from '../../hooks/useTranslate';

const AutomataExplanation: React.FC = () => {
  const { t, t_obj } = useTranslate();
  const concepts = t_obj<Record<string, string>>('automata.explanation.concepts');

  return (
    <Card>
      <h1 className="text-3xl font-bold mb-4">{t('automata.explanation.title')}</h1>
      <p className="mb-6 text-slate-600 dark:text-slate-400">
        {t('automata.explanation.description')}
      </p>
      
      <h2 className="text-2xl font-semibold mb-3">{t('automata.explanation.conceptsTitle')}</h2>
      <div className="space-y-4">
        {concepts && Object.values(concepts).map((conceptHtml, index) => (
          <div key={index} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700">
            <p dangerouslySetInnerHTML={{ __html: conceptHtml }} />
          </div>
        ))}
      </div>
    </Card>
  );
};

export default AutomataExplanation;