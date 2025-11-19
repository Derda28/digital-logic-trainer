
import React from 'react';
import Card from '../shared/Card';
import { useTranslate } from '../../hooks/useTranslate';

const BooleanAlgebraExplanation: React.FC = () => {
  const { t, t_obj } = useTranslate();
  const laws = t_obj<Record<string, string>>('booleanAlgebra.explanation.laws');

  return (
    <Card>
      <h1 className="text-3xl font-bold mb-4">{t('booleanAlgebra.explanation.title')}</h1>
      <p className="mb-6 text-slate-600 dark:text-slate-400">
        {t('booleanAlgebra.explanation.description')}
      </p>
      
      <h2 className="text-2xl font-semibold mb-3">{t('booleanAlgebra.explanation.lawsTitle')}</h2>
      <div className="space-y-4">
        {laws && Object.values(laws).map((lawHtml, index) => (
          <p key={index} dangerouslySetInnerHTML={{ __html: lawHtml }} />
        ))}
      </div>
    </Card>
  );
};

export default BooleanAlgebraExplanation;
