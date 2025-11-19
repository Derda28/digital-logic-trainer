
import React, { useState, useMemo } from 'react';
import type { ActiveView } from './types';
import { navigationData } from './constants/navigation';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import BooleanAlgebraExplanation from './components/BooleanAlgebra/Explanation';
import BooleanAlgebraExamples from './components/BooleanAlgebra/Examples';
import BooleanAlgebraSimulation from './components/BooleanAlgebra/Simulation';
import KVMapsExplanation from './components/KVMaps/Explanation';
import KVMapsExamples from './components/KVMaps/Examples';
import KVMapsSimulation from './components/KVMaps/Simulation';
import CombinatorialCircuitsExplanation from './components/CombinatorialCircuits/Explanation';
import CombinatorialCircuitsExamples from './components/CombinatorialCircuits/Examples';
import CombinatorialCircuitsSimulation from './components/CombinatorialCircuits/Simulation';
import SequentialCircuitsExplanation from './components/SequentialCircuits/Explanation';
import SequentialCircuitsExamples from './components/SequentialCircuits/Examples';
import SequentialCircuitsSimulation from './components/SequentialCircuits/Simulation';
import AutomataExplanation from './components/Automata/Explanation';
import AutomataExamples from './components/Automata/Examples';
import AutomataSimulation from './components/Automata/Simulation';
import AutomataExercises from './components/Automata/Exercises';
import ComingSoon from './components/shared/ComingSoon';
import { useLanguage } from './hooks/useLanguage';

const App: React.FC = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState<ActiveView>({
    topicId: 'boolean-algebra',
    subViewId: 'explanation',
  });
  const { language } = useLanguage();

  const ContentComponent = useMemo(() => {
    switch (`${activeView.topicId}/${activeView.subViewId}`) {
      case 'boolean-algebra/explanation':
        return <BooleanAlgebraExplanation />;
      case 'boolean-algebra/examples':
        return <BooleanAlgebraExamples />;
      case 'boolean-algebra/simulation':
        return <BooleanAlgebraSimulation />;
      case 'kv-maps/explanation':
        return <KVMapsExplanation />;
      case 'kv-maps/examples':
        return <KVMapsExamples />;
      case 'kv-maps/simulation':
        return <KVMapsSimulation />;
      case 'combinatorial-circuits/explanation':
        return <CombinatorialCircuitsExplanation />;
      case 'combinatorial-circuits/examples':
        return <CombinatorialCircuitsExamples />;
      case 'combinatorial-circuits/simulation':
        return <CombinatorialCircuitsSimulation />;
      case 'sequential-circuits/explanation':
        return <SequentialCircuitsExplanation />;
      case 'sequential-circuits/examples':
        return <SequentialCircuitsExamples />;
      case 'sequential-circuits/simulation':
        return <SequentialCircuitsSimulation />;
      case 'automata/explanation':
        return <AutomataExplanation />;
      case 'automata/examples':
        return <AutomataExamples />;
      case 'automata/exercises':
        return <AutomataExercises />;
      case 'automata/simulation':
        return <AutomataSimulation />;
      default:
        return <ComingSoon />;
    }
  }, [activeView, language]);

  return (
    <div className="min-h-screen font-sans text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-900">
      <Header
        onMenuClick={() => setSidebarOpen(!isSidebarOpen)}
        sidebarOpen={isSidebarOpen}
      />
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setSidebarOpen(false)}
        navData={navigationData}
        activeView={activeView}
        setActiveView={setActiveView}
      />
      <main className="p-4 sm:p-6 md:p-8 lg:ml-64 transition-all duration-300">
        <div className="mt-16">{ContentComponent}</div>
      </main>
    </div>
  );
};

export default App;
