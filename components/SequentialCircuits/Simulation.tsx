
import React, { useState, useEffect } from 'react';
import Card from '../shared/Card';
import { useTranslate } from '../../hooks/useTranslate';
import { Activity } from 'lucide-react';

const SequentialCircuitsSimulation: React.FC = () => {
  const { t } = useTranslate();
  const [dataInput, setDataInput] = useState(false);
  const [clock, setClock] = useState(false);
  const [qOutput, setQOutput] = useState(false);
  const [prevClock, setPrevClock] = useState(false);

  // Trigger on rising edge of clock
  useEffect(() => {
    if (clock && !prevClock) {
      setQOutput(dataInput);
    }
    setPrevClock(clock);
  }, [clock, dataInput, prevClock]);

  const handleClockPulse = () => {
    setClock(true);
    setTimeout(() => setClock(false), 200); // Pulse duration
  };

  return (
    <Card>
      <h1 className="text-3xl font-bold mb-2">{t('sequentialCircuits.simulation.title')}</h1>
      <p className="mb-8 text-slate-600 dark:text-slate-400">{t('sequentialCircuits.simulation.description')}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* Visual Diagram */}
        <div className="flex flex-col items-center justify-center">
            <div className="relative w-64 h-64 bg-white dark:bg-slate-800 border-2 border-slate-800 dark:border-slate-200 rounded-lg shadow-xl flex flex-col relative">
                {/* Labels inside the flip flop */}
                <div className="absolute top-4 left-4 font-bold text-xl text-slate-600 dark:text-slate-400">D</div>
                <div className="absolute top-4 right-4 font-bold text-xl text-slate-600 dark:text-slate-400">Q</div>
                <div className="absolute bottom-4 left-4 font-bold text-xl text-slate-600 dark:text-slate-400 flex items-center">
                    <Activity className="mr-1 transform rotate-90" size={20}/> CLK
                </div>
                <div className="absolute bottom-4 right-4 font-bold text-xl text-slate-600 dark:text-slate-400">Q̅</div>

                {/* Center Name */}
                <div className="absolute inset-0 flex items-center justify-center">
                     <span className="text-2xl font-bold text-slate-300 dark:text-slate-600">D Flip-Flop</span>
                </div>

                {/* Connection Lines and Values */}
                {/* Input D */}
                <div className="absolute top-8 -left-16 w-16 h-1 bg-slate-400 flex items-center">
                    <span className={`absolute -left-6 font-mono font-bold ${dataInput ? 'text-green-500' : 'text-slate-500'}`}>
                        {dataInput ? '1' : '0'}
                    </span>
                </div>
                
                {/* Input Clock */}
                 <div className="absolute bottom-8 -left-16 w-16 h-1 bg-slate-400 flex items-center">
                    <span className={`absolute -left-8 font-mono font-bold transition-colors duration-100 ${clock ? 'text-red-500' : 'text-slate-500'}`}>
                        {clock ? 'HIGH' : 'LOW'}
                    </span>
                </div>

                {/* Output Q */}
                 <div className="absolute top-8 -right-16 w-16 h-1 bg-slate-400 flex items-center justify-end">
                    <span className={`absolute -right-6 font-mono font-bold ${qOutput ? 'text-green-500' : 'text-slate-500'}`}>
                        {qOutput ? '1' : '0'}
                    </span>
                </div>

                {/* Output Q_bar */}
                 <div className="absolute bottom-8 -right-16 w-16 h-1 bg-slate-400 flex items-center justify-end">
                     <span className={`absolute -right-6 font-mono font-bold ${!qOutput ? 'text-green-500' : 'text-slate-500'}`}>
                        {!qOutput ? '1' : '0'}
                    </span>
                </div>

                {/* Internal LED Indicator */}
                <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full transition-colors duration-200 mt-8 ${qOutput ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]' : 'bg-slate-300 dark:bg-slate-600'}`}></div>
            </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col justify-center space-y-8">
            <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200 border-b pb-2">{t('sequentialCircuits.simulation.controls')}</h3>
            
            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-200 dark:border-slate-700">
                <label className="text-lg font-medium text-slate-700 dark:text-slate-300">Data Input (D)</label>
                <button 
                    onClick={() => setDataInput(!dataInput)}
                    className={`px-6 py-2 rounded-md font-bold transition-all ${dataInput ? 'bg-green-500 text-white' : 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-400'}`}
                >
                    {dataInput ? '1 (HIGH)' : '0 (LOW)'}
                </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-200 dark:border-slate-700">
                <div className="flex flex-col">
                    <label className="text-lg font-medium text-slate-700 dark:text-slate-300">{t('sequentialCircuits.simulation.clockPulse')}</label>
                    <span className="text-xs text-slate-500">Triggers on rising edge</span>
                </div>
                <button 
                    onClick={handleClockPulse}
                    className="px-6 py-2 bg-indigo-600 active:bg-indigo-700 text-white rounded-md font-bold shadow-md transform active:scale-95 transition-all"
                >
                    PULSE
                </button>
            </div>

            <div className="p-4 bg-white dark:bg-slate-900 rounded-lg border-2 border-indigo-100 dark:border-indigo-900 text-center">
                <div className="text-sm text-slate-500 uppercase tracking-wider mb-1">{t('sequentialCircuits.simulation.state')} (Q)</div>
                <div className={`text-4xl font-mono font-bold ${qOutput ? 'text-green-500' : 'text-slate-400'}`}>
                    {qOutput ? '1' : '0'}
                </div>
            </div>
        </div>

      </div>
    </Card>
  );
};

export default SequentialCircuitsSimulation;