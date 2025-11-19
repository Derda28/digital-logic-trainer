
import React, { useState } from 'react';
import Card from '../shared/Card';
import { useTranslate } from '../../hooks/useTranslate';

interface TruthTable {
  headers: string[];
  rows: (number | string)[][];
}

const BooleanAlgebraSimulation: React.FC = () => {
  const [expression, setExpression] = useState('A & !B');
  const [error, setError] = useState<string | null>(null);
  const [table, setTable] = useState<TruthTable | null>(null);
  const { t } = useTranslate();

  const generateTruthTable = () => {
    setError(null);
    setTable(null);

    const sanitizedExpression = expression
      .replace(/&/g, '&&')
      .replace(/\*/g, '&&')
      .replace(/\|/g, '||')
      .replace(/\+/g, '||');

    const variables = [...new Set(expression.match(/[A-Z]/g) || [])].sort();

    if (variables.length === 0) {
      setError(t('booleanAlgebra.simulation.errorNoVariables'));
      return;
    }
    
    if (variables.length > 8) {
      setError(t('booleanAlgebra.simulation.errorTooManyVariables'));
      return;
    }

    const headers = [...variables, expression];
    const rows: (number | string)[][] = [];
    const numRows = 2 ** variables.length;

    try {
      const func = new Function(...variables, `return ${sanitizedExpression} ? 1 : 0`);
      
      for (let i = 0; i < numRows; i++) {
        const values: boolean[] = [];
        const rowValues: number[] = [];
        
        for (let j = 0; j < variables.length; j++) {
          const val = (i >> (variables.length - 1 - j)) & 1;
          values.push(Boolean(val));
          rowValues.push(val);
        }
        
        const result = func(...values);
        rows.push([...rowValues, result]);
      }
      setTable({ headers, rows });
    } catch (e) {
      setError(t('booleanAlgebra.simulation.errorInvalidExpression'));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    generateTruthTable();
  }

  return (
    <Card>
      <h1 className="text-3xl font-bold mb-2">{t('booleanAlgebra.simulation.title')}</h1>
      <p className="mb-6 text-slate-600 dark:text-slate-400">{t('booleanAlgebra.simulation.description')}</p>
      
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 mb-6">
        <div className="flex-grow">
          <label htmlFor="expression-input" className="sr-only">{t('booleanAlgebra.simulation.inputLabel')}</label>
          <input
            id="expression-input"
            type="text"
            value={expression}
            onChange={(e) => setExpression(e.target.value)}
            placeholder="e.g., A & (B | !C)"
            className="w-full px-4 py-2 font-mono bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <button type="submit" className="px-5 py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-slate-800 focus:ring-indigo-500">
          {t('booleanAlgebra.simulation.generateButton')}
        </button>
      </form>
      
      {error && (
        <div className="bg-red-100 dark:bg-red-900/50 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-300 px-4 py-3 rounded-md" role="alert">
          <strong className="font-bold">{t('booleanAlgebra.simulation.errorTitle')}: </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      )}
      
      {table && (
        <div className="overflow-x-auto mt-6">
          <table className="min-w-full text-center border-collapse">
            <thead className="bg-slate-100 dark:bg-slate-700">
              <tr>
                {table.headers.map((header, index) => (
                  <th key={index} className="p-3 font-semibold text-sm text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 font-mono tracking-wider">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="font-mono text-slate-600 dark:text-slate-300 odd:bg-white even:bg-slate-50 dark:odd:bg-slate-800 dark:even:bg-slate-800/50">
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className={`p-3 border border-slate-200 dark:border-slate-600 ${cellIndex === row.length -1 ? 'font-bold text-indigo-600 dark:text-indigo-400' : ''}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
};

export default BooleanAlgebraSimulation;
