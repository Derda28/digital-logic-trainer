
import React from 'react';
import { Wrench } from 'lucide-react';
import Card from './Card';
import { useTranslate } from '../../hooks/useTranslate';

const ComingSoon: React.FC = () => {
  const { t } = useTranslate();
  return (
    <Card className="flex flex-col items-center justify-center text-center p-12">
      <Wrench className="w-16 h-16 mb-4 text-indigo-500" />
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">{t('comingSoon.title')}</h2>
      <p className="text-slate-500 dark:text-slate-400">{t('comingSoon.description')}</p>
    </Card>
  );
};

export default ComingSoon;
