
import React, { useState, useEffect } from 'react';
import Card from '../shared/Card';
import { useTranslate } from '../../hooks/useTranslate';
import { ChevronLeft, ChevronRight, CheckCircle, XCircle, HelpCircle } from 'lucide-react';

interface Question {
    id: string;
    correctOption: string;
}

const questions: Question[] = [
    { id: 'q1', correctOption: 'b' },
    { id: 'q2', correctOption: 'c' },
    { id: 'q3', correctOption: 'b' },
];

const AutomataExercises: React.FC = () => {
  const { t, t_obj } = useTranslate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');

  const currentQuestion = questions[currentIndex];
  const options = t_obj<Record<string, string>>(`automata.exercises.${currentQuestion.id}.options`);

  // Reset state when moving to a new question
  useEffect(() => {
    setSelectedOption(null);
    setStatus('idle');
  }, [currentIndex]);

  const handleCheck = () => {
    if (!selectedOption) return;
    
    if (selectedOption === currentQuestion.correctOption) {
        setStatus('correct');
    } else {
        setStatus('incorrect');
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
        setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
        setCurrentIndex(prev => prev - 1);
    }
  };

  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <Card>
       <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">{t('automata.exercises.title')}</h1>
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
             {t('automata.exercises.questionCount')
                .replace('{current}', String(currentIndex + 1))
                .replace('{total}', String(questions.length))
             }
          </span>
       </div>

       {/* Progress Bar */}
       <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5 mb-8">
          <div className="bg-indigo-600 h-2.5 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
       </div>
      
       <div className="min-h-[400px] flex flex-col justify-between">
          <div>
              <h2 className="text-xl font-semibold mb-6 text-slate-800 dark:text-slate-200 leading-relaxed">
                  {t(`automata.exercises.${currentQuestion.id}.question`)}
              </h2>

              <div className="space-y-3">
                  {options && Object.entries(options).map(([key, text]) => (
                      <button
                          key={key}
                          onClick={() => status !== 'correct' && setSelectedOption(key)}
                          disabled={status === 'correct'}
                          className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 flex items-center ${
                              selectedOption === key 
                                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 dark:border-indigo-500' 
                                  : 'border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700'
                          } ${status === 'correct' ? 'cursor-default opacity-80' : ''}`}
                      >
                          <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mr-4 flex-shrink-0 ${
                              selectedOption === key 
                                  ? 'border-indigo-600 dark:border-indigo-500' 
                                  : 'border-slate-400 dark:border-slate-500'
                          }`}>
                              {selectedOption === key && <div className="w-3 h-3 bg-indigo-600 dark:bg-indigo-500 rounded-full"></div>}
                          </div>
                          <span className="text-slate-700 dark:text-slate-300">{text}</span>
                      </button>
                  ))}
              </div>
          </div>

          {/* Feedback Area */}
          {status !== 'idle' && (
              <div className={`mt-8 p-4 rounded-lg border flex items-start ${
                  status === 'correct' 
                      ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' 
                      : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
              }`}>
                  <div className="mt-1 flex-shrink-0">
                      {status === 'correct' 
                          ? <CheckCircle className="text-green-600 dark:text-green-400" size={24} /> 
                          : <XCircle className="text-red-600 dark:text-red-400" size={24} />
                      }
                  </div>
                  <div className="ml-3">
                      <h3 className={`text-lg font-bold ${status === 'correct' ? 'text-green-800 dark:text-green-300' : 'text-red-800 dark:text-red-300'}`}>
                          {status === 'correct' ? t('automata.exercises.correct') : t('automata.exercises.incorrect')}
                      </h3>
                      <p className="mt-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                          <strong className="block mb-1 flex items-center gap-1 text-slate-800 dark:text-slate-200">
                              <HelpCircle size={14}/> Explanation:
                          </strong>
                          {t(`automata.exercises.${currentQuestion.id}.explanation`)}
                      </p>
                  </div>
              </div>
          )}

          {/* Navigation & Action Buttons */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
               <button 
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  className="flex items-center px-4 py-2 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
               >
                  <ChevronLeft size={20} className="mr-1" /> {t('automata.exercises.prev')}
               </button>

               {status === 'idle' || status === 'incorrect' ? (
                   <button 
                      onClick={handleCheck}
                      disabled={!selectedOption}
                      className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md"
                   >
                      {t('automata.exercises.check')}
                   </button>
               ) : (
                   <button 
                      onClick={handleNext}
                      disabled={currentIndex === questions.length - 1}
                      className={`flex items-center px-6 py-2 font-bold rounded-md transition-colors shadow-md ${
                          currentIndex === questions.length - 1 
                            ? 'bg-slate-300 dark:bg-slate-700 text-slate-500 cursor-not-allowed' 
                            : 'bg-indigo-600 text-white hover:bg-indigo-700'
                      }`}
                   >
                      {t('automata.exercises.next')} <ChevronRight size={20} className="ml-1" />
                   </button>
               )}
          </div>
       </div>
    </Card>
  );
};

export default AutomataExercises;
