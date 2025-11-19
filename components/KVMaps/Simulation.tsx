
import React, { useState } from 'react';
import Card from '../shared/Card';
import { useTranslate } from '../../hooks/useTranslate';

const grayCode = ['00', '01', '11', '10'];
const initialGrid = () => Array(4).fill(0).map(() => Array(4).fill(0));

const KVMapsSimulation: React.FC = () => {
  const [grid, setGrid] = useState<number[][]>(initialGrid());
  const { t } = useTranslate();

  const toggleCell = (rowIndex: number, colIndex: number) => {
    const newGrid = grid.map(row => [...row]);
    newGrid[rowIndex][colIndex] = newGrid[rowIndex][colIndex] === 0 ? 1 : 0;
    setGrid(newGrid);
  };

  return (
    <Card>
      <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4">
        <div>
            <h1 className="text-3xl font-bold mb-2">{t('kvMaps.simulation.title')}</h1>
            <p className="mb-4 text-slate-600 dark:text-slate-400">{t('kvMaps.simulation.description')}</p>
        </div>
        <button 
            onClick={() => setGrid(initialGrid())}
            className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold rounded-md hover:bg-slate-300 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-slate-800 focus:ring-indigo-500 self-start sm:self-center"
        >
            {t('kvMaps.simulation.resetButton')}
        </button>
      </div>
      
      <div className="flex justify-center p-4">
        <div className="relative">
          {/* Column Headers */}
          <div className="flex ml-[60px]">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full pr-2 font-mono text-sm text-slate-500">AB \ CD</div>
            {grayCode.map(code => (
              <div key={code} className="w-16 h-10 flex items-center justify-center font-mono font-semibold text-slate-500 dark:text-slate-400">
                {code}
              </div>
            ))}
          </div>
          <div className="flex">
            {/* Row Headers */}
            <div className="flex flex-col mr-2">
              {grayCode.map(code => (
                <div key={code} className="w-10 h-16 flex items-center justify-center font-mono font-semibold text-slate-500 dark:text-slate-400">
                  {code}
                </div>
              ))}
            </div>
            {/* Grid */}
            <div className="grid grid-cols-4 border-t border-l border-slate-300 dark:border-slate-600">
              {grid.map((row, rowIndex) => 
                row.map((cell, colIndex) => (
                  <button
                    key={`${rowIndex}-${colIndex}`}
                    onClick={() => toggleCell(rowIndex, colIndex)}
                    className={`w-16 h-16 flex items-center justify-center text-3xl font-bold border-b border-r border-slate-300 dark:border-slate-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 ${
                      cell === 1 ? 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300' : 'bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {cell}
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default KVMapsSimulation;
