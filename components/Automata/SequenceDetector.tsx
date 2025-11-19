
import React, { useState } from 'react';
import { useTranslate } from '../../hooks/useTranslate';
import { RotateCcw } from 'lucide-react';

const SequenceDetector: React.FC = () => {
  const { t } = useTranslate();
  const [currentState, setCurrentState] = useState<'S0' | 'S1' | 'S2' | 'S3'>('S0');
  const [history, setHistory] = useState<string>('');
  const [success, setSuccess] = useState(false);

  const handleInput = (input: '0' | '1') => {
    setHistory(prev => (prev + input).slice(-12)); // Keep last 12 chars
    
    let nextState: 'S0' | 'S1' | 'S2' | 'S3' = currentState;

    // Logic for Sequence Detector "101" (Overlapping allowed)
    switch (currentState) {
      case 'S0': // Initial
        if (input === '1') nextState = 'S1';
        else nextState = 'S0';
        break;
      case 'S1': // Has '1'
        if (input === '0') nextState = 'S2'; // Has '10'
        else nextState = 'S1'; // Has '11' -> '1' is still valid start
        break;
      case 'S2': // Has '10'
        if (input === '1') nextState = 'S3'; // Has '101' -> Success
        else nextState = 'S0'; // Has '100' -> Reset
        break;
      case 'S3': // Has '101' (Success State)
        // Sequence is 101. 
        // If 0 -> 1010 -> Last two are 10 -> S2
        // If 1 -> 1011 -> Last one is 1 -> S1
        if (input === '0') nextState = 'S2';
        else nextState = 'S1';
        break;
    }

    setCurrentState(nextState);
    setSuccess(nextState === 'S3');
  };

  const reset = () => {
    setCurrentState('S0');
    setHistory('');
    setSuccess(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div className="max-w-xl">
            <p className="text-slate-600 dark:text-slate-400">{t('automata.simulation.detector.description')}</p>
        </div>
        <button 
            onClick={reset}
            className="mt-4 sm:mt-0 flex items-center px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold rounded-md hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
        >
            <RotateCcw size={18} className="mr-2"/> {t('automata.simulation.detector.reset')}
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Visualization Area */}
        <div className="lg:col-span-2 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-700 p-8 relative min-h-[300px] flex items-center justify-center">
            
            {/* Connection Lines (Simplified visual representation) */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-3/4 h-1 bg-slate-300 dark:bg-slate-600"></div>
            </div>

            {/* States */}
            <div className="flex justify-between w-full relative z-10">
                {['S0', 'S1', 'S2', 'S3'].map((state) => (
                    <div key={state} className="flex flex-col items-center">
                        <div 
                            className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-xl font-bold border-4 transition-all duration-300 shadow-lg ${
                                currentState === state 
                                    ? 'bg-indigo-600 border-indigo-400 text-white scale-110 shadow-indigo-500/30' 
                                    : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-400'
                            } ${state === 'S3' && currentState === 'S3' ? 'animate-pulse bg-green-600 border-green-400' : ''}`}
                        >
                            {state}
                        </div>
                        {state === 'S0' && <span className="mt-2 text-xs font-mono text-slate-400">START</span>}
                        {state === 'S3' && <span className="mt-2 text-xs font-bold text-green-600 dark:text-green-400">TARGET</span>}
                    </div>
                ))}
            </div>
        </div>

        {/* Controls & Status */}
        <div className="space-y-6">
            {/* Display */}
            <div className="bg-slate-900 rounded-lg p-6 text-center shadow-inner">
                <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">{t('automata.simulation.detector.inputSequence')}</div>
                <div className="font-mono text-xl text-green-400 h-8 overflow-hidden whitespace-nowrap tracking-widest">
                    {history || '_'}
                </div>
            </div>

            {/* Output Indicator */}
             <div className={`p-4 rounded-lg border-2 text-center transition-all duration-300 ${
                 success 
                    ? 'bg-green-100 dark:bg-green-900/30 border-green-500 text-green-700 dark:text-green-400' 
                    : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-500'
             }`}>
                <div className="text-xs uppercase tracking-wider mb-1 font-bold">{t('automata.simulation.detector.currentOutput')}</div>
                <div className="text-3xl font-mono font-bold">{success ? '1' : '0'}</div>
            </div>

            {/* Buttons */}
            <div className="grid grid-cols-2 gap-4">
                <button 
                    onClick={() => handleInput('0')}
                    className="py-4 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-lg font-mono text-xl font-bold shadow-md transition-all transform active:scale-95"
                >
                    0
                </button>
                <button 
                    onClick={() => handleInput('1')}
                    className="py-4 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-lg font-mono text-xl font-bold shadow-md transition-all transform active:scale-95"
                >
                    1
                </button>
            </div>

            {/* Legend */}
            <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700 text-sm space-y-2">
                <div className="flex items-center text-slate-600 dark:text-slate-400"><span className="w-2 h-2 bg-slate-400 rounded-full mr-2"></span>{t('automata.simulation.detector.legend.s0')}</div>
                <div className="flex items-center text-slate-600 dark:text-slate-400"><span className="w-2 h-2 bg-slate-400 rounded-full mr-2"></span>{t('automata.simulation.detector.legend.s1')}</div>
                <div className="flex items-center text-slate-600 dark:text-slate-400"><span className="w-2 h-2 bg-slate-400 rounded-full mr-2"></span>{t('automata.simulation.detector.legend.s2')}</div>
                <div className="flex items-center text-green-600 dark:text-green-400 font-medium"><span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>{t('automata.simulation.detector.legend.s3')}</div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SequenceDetector;
