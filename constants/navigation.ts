
import type { ModuleData } from '../types';

export const navigationData: ModuleData = {
  titleKey: 'nav.moduleTitle',
  topics: [
    {
      id: 'boolean-algebra',
      titleKey: 'nav.booleanAlgebra',
      subViews: [
        { id: 'explanation', titleKey: 'nav.explanation' },
        { id: 'examples', titleKey: 'nav.examples' },
        { id: 'exercises', titleKey: 'nav.exercises' },
        { id: 'simulation', titleKey: 'nav.simulation' },
      ],
    },
    {
      id: 'kv-maps',
      titleKey: 'nav.kvMaps',
      subViews: [
        { id: 'explanation', titleKey: 'nav.explanation' },
        { id: 'examples', titleKey: 'nav.examples' },
        { id: 'exercises', titleKey: 'nav.exercises' },
        { id: 'simulation', titleKey: 'nav.simulation' },
      ],
    },
    {
      id: 'combinatorial-circuits',
      titleKey: 'nav.combinatorialCircuits',
      subViews: [
        { id: 'explanation', titleKey: 'nav.explanation' },
        { id: 'examples', titleKey: 'nav.examples' },
        { id: 'exercises', titleKey: 'nav.exercises' },
        { id: 'simulation', titleKey: 'nav.simulation' },
      ],
    },
    {
      id: 'sequential-circuits',
      titleKey: 'nav.sequentialCircuits',
      subViews: [
        { id: 'explanation', titleKey: 'nav.explanation' },
        { id: 'examples', titleKey: 'nav.examples' },
        { id: 'exercises', titleKey: 'nav.exercises' },
        { id: 'simulation', titleKey: 'nav.simulation' },
      ],
    },
    {
      id: 'automata',
      titleKey: 'nav.automata',
      subViews: [
        { id: 'explanation', titleKey: 'nav.explanation' },
        { id: 'examples', titleKey: 'nav.examples' },
        { id: 'exercises', titleKey: 'nav.exercises' },
        { id: 'simulation', titleKey: 'nav.simulation' },
      ],
    },
  ],
};