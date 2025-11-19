
import React, { useState } from 'react';
import Card from '../shared/Card';
import { useTranslate } from '../../hooks/useTranslate';

const CombinatorialCircuitsSimulation: React.FC = () => {
  const { t } = useTranslate();
  const [inputA, setInputA] = useState(false);
  const [inputB, setInputB] = useState(false);
  const [inputCin, setInputCin] = useState(false);

  // Full Adder Logic
  // Sum = A XOR B XOR Cin
  const sum = (inputA ? 1 : 0) ^ (inputB ? 1 : 0) ^ (inputCin ? 1 : 0);
  
  // Cout = (A AND B) OR (Cin AND (A XOR B))
  const aXorB = (inputA ? 1 : 0) ^ (inputB ? 1 : 0);
  const cout = ((inputA && inputB) ? 1 : 0) || ((inputCin && aXorB) ? 1 : 0);

  // Truth table data
  const combinations = [
    { a: 0, b: 0, c: 0, s: 0, cout: 0 },
    { a: 0, b: 0, c: 1, s: 1, cout: 0 },
    { a: 0, b: 1, c: 0, s: 1, cout: 0 },
    { a: 0, b: 1, c: 1, s: 0, cout: 1 },
    { a: 1, b: 0, c: 0, s: 1, cout: 0 },
    { a: 1, b: 0, c: 1, s: 0, cout: 1 },
    { a: 1, b: 1, c: 0, s: 0, cout: 1 },
    { a: 1, b: 1, c: 1, s: 1, cout: 1 },
  ];

  const getCurrentRowIndex = () => {
    return combinations.findIndex(
      row => row.a === (inputA ? 1 : 0) && row.b === (inputB ? 1 : 0) && row.c === (inputCin ? 1 : 0)
    );
  };

  return (
    <Card>
      <h1 className="text-3xl font-bold mb-2">{t('combinatorialCircuits.simulation.title')}</h1>
      <p className="mb-8 text-slate-600 dark:text-slate-400">{t('combinatorialCircuits.simulation.description')}</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Visual Simulation */}
        <div className="flex flex-col items-center">
           <h3 className="text-lg font-semibold mb-4 text-slate-700 dark:text-slate-300">{t('combinatorialCircuits.simulation.inputs')}</h3>
           
           <div className="flex space-x-8 mb-8">
              <div className="flex flex-col items-center space-y-2">
                  <button 
                    onClick={() => setInputA(!inputA)}
                    className={`w-12 h-12 rounded-full font-bold text-lg shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${inputA ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}`}
                  >
                    A
                  </button>
                  <span className="text-sm font-mono">{inputA ? '1' : '0'}</span>
              </div>
              <div className="flex flex-col items-center space-y-2">
                  <button 
                    onClick={() => setInputB(!inputB)}
                    className={`w-12 h-12 rounded-full font-bold text-lg shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${inputB ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}`}
                  >
                    B
                  </button>
                  <span className="text-sm font-mono">{inputB ? '1' : '0'}</span>
              </div>
              <div className="flex flex-col items-center space-y-2">
                  <button 
                    onClick={() => setInputCin(!inputCin)}
                    className={`w-12 h-12 rounded-full font-bold text-lg shadow-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${inputCin ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}`}
                  >
                    Cin
                  </button>
                  <span className="text-sm font-mono">{inputCin ? '1' : '0'}</span>
              </div>
           </div>

           {/* Black Box Visual */}
           <div className="w-full max-w-xs h-40 bg-white dark:bg-slate-800 border-2 border-slate-800 dark:border-slate-200 rounded-lg flex items-center justify-center shadow-lg mb-8 relative">
               <div className="absolute -left-4 top-1/4 w-4 h-1 bg-slate-400"></div>
               <div className="absolute -left-4 top-2/4 w-4 h-1 bg-slate-400"></div>
               <div className="absolute -left-4 top-3/4 w-4 h-1 bg-slate-400"></div>
               
               <div className="text-xl font-bold tracking-widest">FULL ADDER</div>
               
               <div className="absolute -right-4 top-1/3 w-4 h-1 bg-slate-400"></div>
               <div className="absolute -right-4 top-2/3 w-4 h-1 bg-slate-400"></div>
           </div>

           <h3 className="text-lg font-semibold mb-4 text-slate-700 dark:text-slate-300">{t('combinatorialCircuits.simulation.outputs')}</h3>
           <div className="flex space-x-12">
              <div className="flex flex-col items-center space-y-2">
                  <div className={`w-16 h-16 rounded-full border-4 flex items-center justify-center font-bold text-xl shadow-inner transition-colors duration-300 ${sum ? 'bg-yellow-400 border-yellow-600 text-yellow-900' : 'bg-slate-200 dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-400'}`}>
                      S
                  </div>
                  <span className="font-mono font-medium">Sum: {sum}</span>
              </div>
              <div className="flex flex-col items-center space-y-2">
                  <div className={`w-16 h-16 rounded-full border-4 flex items-center justify-center font-bold text-xl shadow-inner transition-colors duration-300 ${cout ? 'bg-yellow-400 border-yellow-600 text-yellow-900' : 'bg-slate-200 dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-400'}`}>
                      Cout
                  </div>
                  <span className="font-mono font-medium">Carry: {cout}</span>
              </div>
           </div>
        </div>

        {/* Truth Table */}
        <div>
            <h3 className="text-lg font-semibold mb-4 text-center text-slate-700 dark:text-slate-300">{t('combinatorialCircuits.simulation.truthTable')}</h3>
            <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700">
                <table className="min-w-full text-center text-sm">
                    <thead className="bg-slate-100 dark:bg-slate-800">
                        <tr>
                            <th className="py-2 px-3 font-semibold text-slate-600 dark:text-slate-300">A</th>
                            <th className="py-2 px-3 font-semibold text-slate-600 dark:text-slate-300">B</th>
                            <th className="py-2 px-3 font-semibold text-slate-600 dark:text-slate-300">Cin</th>
                            <th className="py-2 px-3 font-bold text-indigo-600 dark:text-indigo-400">Sum</th>
                            <th className="py-2 px-3 font-bold text-indigo-600 dark:text-indigo-400">Cout</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                        {combinations.map((row, index) => (
                            <tr 
                                key={index} 
                                className={`transition-colors duration-200 ${index === getCurrentRowIndex() ? 'bg-indigo-100 dark:bg-indigo-900/40 font-bold' : 'bg-white dark:bg-slate-900'}`}
                            >
                                <td className="py-2 px-3 font-mono">{row.a}</td>
                                <td className="py-2 px-3 font-mono">{row.b}</td>
                                <td className="py-2 px-3 font-mono">{row.c}</td>
                                <td className="py-2 px-3 font-mono text-indigo-600 dark:text-indigo-400">{row.s}</td>
                                <td className="py-2 px-3 font-mono text-indigo-600 dark:text-indigo-400">{row.cout}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
      </div>
    </Card>
  );
};

export default CombinatorialCircuitsSimulation;
