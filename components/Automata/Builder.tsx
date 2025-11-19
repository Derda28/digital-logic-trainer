
import React, { useState, useRef, useEffect } from 'react';
import { useTranslate } from '../../hooks/useTranslate';
import { Circle, Move, Trash2, MousePointer2, ArrowRight, Play, RotateCcw } from 'lucide-react';

interface Node {
  id: number;
  x: number;
  y: number;
  isStart: boolean;
  isFinal: boolean;
}

interface Edge {
  id: number;
  source: number;
  target: number;
  label: string; // '0', '1', or '0,1'
}

const Builder: React.FC = () => {
  const { t } = useTranslate();
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [mode, setMode] = useState<'select' | 'transition'>('select');
  const [selectedNode, setSelectedNode] = useState<number | null>(null);
  const [simulationInput, setSimulationInput] = useState('');
  const [simStatus, setSimStatus] = useState<'idle' | 'running' | 'accepted' | 'rejected'>('idle');
  const [activeNodeId, setActiveNodeId] = useState<number | null>(null);
  
  // Dragging state
  const [draggingNode, setDraggingNode] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Transition creation state
  const [transitionStart, setTransitionStart] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, type: string) => {
    e.dataTransfer.setData('application/reactflow', type);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (!svgRef.current) return;

    const svgRect = svgRef.current.getBoundingClientRect();
    const x = e.clientX - svgRect.left;
    const y = e.clientY - svgRect.top;

    const newNode: Node = {
      id: Date.now(),
      x,
      y,
      isStart: nodes.length === 0, // First node is start
      isFinal: false,
    };

    setNodes([...nodes, newNode]);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  // Mouse interactions on SVG for moving nodes
  const handleMouseDown = (e: React.MouseEvent, nodeId: number) => {
    e.stopPropagation();
    if (mode === 'select') {
      setDraggingNode(nodeId);
      setSelectedNode(nodeId);
    } else if (mode === 'transition') {
      if (transitionStart === null) {
        setTransitionStart(nodeId);
      } else {
        // Complete transition
        addTransition(transitionStart, nodeId);
        setTransitionStart(null);
      }
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (draggingNode !== null && svgRef.current) {
      const svgRect = svgRef.current.getBoundingClientRect();
      const x = e.clientX - svgRect.left;
      const y = e.clientY - svgRect.top;

      setNodes(nodes.map(n => n.id === draggingNode ? { ...n, x, y } : n));
    }
  };

  const handleMouseUp = () => {
    setDraggingNode(null);
  };

  const handleNodeDoubleClick = (nodeId: number) => {
    setNodes(nodes.map(n => n.id === nodeId ? { ...n, isFinal: !n.isFinal } : n));
  };

  const handleNodeRightClick = (e: React.MouseEvent, nodeId: number) => {
    e.preventDefault();
    setNodes(nodes.map(n => ({ ...n, isStart: n.id === nodeId })));
  };

  const addTransition = (sourceId: number, targetId: number) => {
    const label = prompt('Transition input (0 or 1):', '0');
    if (label !== '0' && label !== '1') return;

    // Check if exists
    const existing = edges.find(e => e.source === sourceId && e.target === targetId);
    if (existing) {
       // Basic logic: overwrite or append. Let's simplified: overwrite if same, comma if diff
       if (existing.label.includes(label)) return;
       setEdges(edges.map(e => e.id === existing.id ? { ...e, label: e.label + ',' + label } : e));
    } else {
      setEdges([...edges, { id: Date.now(), source: sourceId, target: targetId, label }]);
    }
  };

  const clearAll = () => {
    setNodes([]);
    setEdges([]);
    setSimStatus('idle');
    setActiveNodeId(null);
  };

  const runSimulation = () => {
    if (!simulationInput.match(/^[01]*$/)) {
        alert('Invalid input. Use 0s and 1s.');
        return;
    }

    const startNode = nodes.find(n => n.isStart);
    if (!startNode) {
        alert('No start state defined.');
        return;
    }

    setSimStatus('running');
    setActiveNodeId(startNode.id);

    let currentId = startNode.id;
    let step = 0;
    const inputs = simulationInput.split('');

    const interval = setInterval(() => {
        if (step >= inputs.length) {
            // Finished
            clearInterval(interval);
            const endNode = nodes.find(n => n.id === currentId);
            setSimStatus(endNode?.isFinal ? 'accepted' : 'rejected');
            return;
        }

        const inputChar = inputs[step];
        const edge = edges.find(e => e.source === currentId && e.label.includes(inputChar));

        if (edge) {
            currentId = edge.target;
            setActiveNodeId(currentId);
            step++;
        } else {
            // Stuck
            clearInterval(interval);
            setSimStatus('rejected');
        }
    }, 800);
  };

  const resetSim = () => {
    setSimStatus('idle');
    setActiveNodeId(null);
    const start = nodes.find(n => n.isStart);
    if (start) setActiveNodeId(start.id);
  };

  return (
    <div className="flex flex-col lg:flex-row h-[600px] gap-4">
      {/* Sidebar / Palette */}
      <div className="w-full lg:w-64 flex flex-col gap-4 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
        <h3 className="font-bold text-slate-700 dark:text-slate-300">{t('automata.simulation.builder.tools.palette')}</h3>
        
        {/* Draggable Item */}
        <div 
            draggable 
            onDragStart={(e) => handleDragStart(e, 'node')}
            className="p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 rounded-lg cursor-move flex items-center gap-3 hover:shadow-md transition-shadow"
        >
            <Circle size={20} className="text-indigo-500" />
            <span className="text-sm font-medium">{t('automata.simulation.builder.tools.state')}</span>
        </div>

        <div className="my-2 border-t border-slate-200 dark:border-slate-700"></div>

        {/* Tools */}
        <div className="flex flex-col gap-2">
            <button
                onClick={() => setMode('select')}
                className={`p-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors ${mode === 'select' ? 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'}`}
            >
                <MousePointer2 size={18} /> {t('automata.simulation.builder.tools.select')}
            </button>
            <button
                onClick={() => setMode('transition')}
                className={`p-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors ${mode === 'transition' ? 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'}`}
            >
                <ArrowRight size={18} /> {t('automata.simulation.builder.tools.transition')}
            </button>
             <button
                onClick={clearAll}
                className="p-2 rounded-lg flex items-center gap-2 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            >
                <Trash2 size={18} /> {t('automata.simulation.builder.tools.delete')}
            </button>
        </div>

        <div className="mt-auto space-y-2">
             <div className="text-xs text-slate-400 dark:text-slate-500 space-y-1">
                <p>• {t('automata.simulation.builder.instructions.drag')}</p>
                <p>• {t('automata.simulation.builder.instructions.connect')}</p>
                <p>• {t('automata.simulation.builder.instructions.start')}</p>
                <p>• {t('automata.simulation.builder.instructions.final')}</p>
             </div>
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="flex-1 flex flex-col gap-4">
          {/* Simulation Controls */}
          <div className="bg-white dark:bg-slate-800 p-3 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-3 shadow-sm">
              <input 
                type="text" 
                value={simulationInput}
                onChange={(e) => setSimulationInput(e.target.value.replace(/[^01]/g, ''))}
                placeholder={t('automata.simulation.builder.controls.inputPlaceholder')}
                className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
              />
              <button 
                onClick={runSimulation}
                disabled={simStatus === 'running'}
                className="px-4 py-2 bg-green-600 text-white rounded-md font-medium hover:bg-green-700 disabled:opacity-50 flex items-center gap-2"
              >
                <Play size={16} /> {t('automata.simulation.builder.controls.run')}
              </button>
              <button 
                onClick={resetSim}
                className="px-3 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-md hover:bg-slate-300 dark:hover:bg-slate-600"
              >
                <RotateCcw size={18} />
              </button>
              <div className={`px-3 py-1 rounded-md text-sm font-bold ${
                  simStatus === 'idle' ? 'text-slate-400' :
                  simStatus === 'running' ? 'text-indigo-500' :
                  simStatus === 'accepted' ? 'text-green-600 bg-green-50 dark:bg-green-900/20' :
                  'text-red-600 bg-red-50 dark:bg-red-900/20'
              }`}>
                  {simStatus === 'idle' ? t('automata.simulation.builder.status.idle') :
                   simStatus === 'running' ? t('automata.simulation.builder.status.running') :
                   simStatus === 'accepted' ? t('automata.simulation.builder.status.accepted') :
                   t('automata.simulation.builder.status.rejected')}
              </div>
          </div>

          {/* SVG Canvas */}
          <div className="flex-1 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden relative">
             <svg 
                ref={svgRef}
                className="w-full h-full cursor-crosshair"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
             >
                <defs>
                    <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="28" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#94a3b8" />
                    </marker>
                </defs>
                
                {/* Edges */}
                {edges.map(edge => {
                    const source = nodes.find(n => n.id === edge.source);
                    const target = nodes.find(n => n.id === edge.target);
                    if (!source || !target) return null;

                    // Simple straight line for now
                    // For self-loop, we need a curve. 
                    const isSelf = source.id === target.id;
                    
                    let d = '';
                    let textX = 0;
                    let textY = 0;

                    if (isSelf) {
                        d = `M ${source.x} ${source.y - 20} C ${source.x - 50} ${source.y - 80}, ${source.x + 50} ${source.y - 80}, ${source.x} ${source.y - 20}`;
                        textX = source.x;
                        textY = source.y - 60;
                    } else {
                         d = `M ${source.x} ${source.y} L ${target.x} ${target.y}`;
                         textX = (source.x + target.x) / 2;
                         textY = (source.y + target.y) / 2 - 10;
                    }

                    return (
                        <g key={edge.id}>
                            <path 
                                d={d} 
                                stroke="#94a3b8" 
                                strokeWidth="2" 
                                fill="none" 
                                markerEnd={!isSelf ? "url(#arrowhead)" : ""} 
                            />
                            <rect x={textX - 10} y={textY - 10} width="20" height="20" rx="4" fill="white" className="dark:fill-slate-800" />
                            <text x={textX} y={textY + 4} textAnchor="middle" className="text-xs font-bold fill-slate-600 dark:fill-slate-300 pointer-events-none select-none">{edge.label}</text>
                        </g>
                    )
                })}

                {/* Drawing Line */}
                {transitionStart && draggingNode === null && nodes.find(n => n.id === transitionStart) && (
                     // This is tricky without current mouse pos in SVG coords available outside move event.
                     // We skip visual drag line for simplicity in this implementation version, rely on click-click.
                     null
                )}

                {/* Nodes */}
                {nodes.map(node => (
                    <g 
                        key={node.id} 
                        transform={`translate(${node.x},${node.y})`}
                        onMouseDown={(e) => handleMouseDown(e, node.id)}
                        onDoubleClick={() => handleNodeDoubleClick(node.id)}
                        onContextMenu={(e) => handleNodeRightClick(e, node.id)}
                        className="cursor-pointer"
                    >
                        <circle 
                            r="24" 
                            className={`
                                transition-all duration-300
                                ${activeNodeId === node.id ? 'fill-indigo-100 dark:fill-indigo-900 stroke-indigo-500 stroke-[3px]' : 'fill-white dark:fill-slate-800 stroke-slate-400 stroke-2'}
                                ${node.isStart ? 'stroke-indigo-500' : ''}
                            `}
                        />
                        {node.isFinal && (
                            <circle 
                                r="18" 
                                fill="none"
                                className="stroke-slate-400 stroke-2 pointer-events-none"
                            />
                        )}
                        {node.isStart && (
                             <path d="M -40 0 L -28 0" stroke="#6366f1" strokeWidth="2" markerEnd="url(#arrowhead)" />
                        )}
                        <text textAnchor="middle" dy="5" className="text-xs font-bold fill-slate-700 dark:fill-slate-200 pointer-events-none select-none">
                            {node.id.toString().slice(-3)}
                        </text>
                    </g>
                ))}
             </svg>
             
             {nodes.length === 0 && (
                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-slate-400 dark:text-slate-600">
                     <p>{t('automata.simulation.builder.description')}</p>
                 </div>
             )}
          </div>
      </div>
    </div>
  );
};

export default Builder;
