
import React from 'react';
import Card from '../shared/Card';
import { useTranslate } from '../../hooks/useTranslate';

const KVMapsExplanation: React.FC = () => {
  const { t, t_obj } = useTranslate();
  const steps = t_obj<Record<string, string>>('kvMaps.explanation.steps');

  return (
    <Card>
      <h1 className="text-3xl font-bold mb-4">{t('kvMaps.explanation.title')}</h1>
      <p className="mb-6 text-slate-600 dark:text-slate-400">
        {t('kvMaps.explanation.description')}
      </p>
      
      <h2 className="text-2xl font-semibold mb-3">{t('kvMaps.explanation.howItWorksTitle')}</h2>
      <div className="space-y-4">
        {steps && Object.values(steps).map((stepHtml, index) => (
          <p key={index} dangerouslySetInnerHTML={{ __html: stepHtml }} />
        ))}
      </div>
    </Card>
  );
};

export default KVMapsExplanation;
