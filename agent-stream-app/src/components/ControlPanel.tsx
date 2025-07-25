import React, { useState } from 'react';
import { Play, Square, RotateCcw, Plus, Trash2 } from 'lucide-react';

interface ControlPanelProps {
  isStreaming: boolean;
  onStart: () => void;
  onStop: () => void;
  onReset: () => void;
  onSimulateStream: (agentNames: string[]) => void;
  agentCount: number;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  isStreaming,
  onStart,
  onStop,
  onReset,
  onSimulateStream,
  agentCount,
}) => {
  const [agentNames, setAgentNames] = useState<string[]>([
    'Data Collector Agent',
    'Data Processor Agent',
    'ML Model Agent',
    'Report Generator Agent',
    'Email Sender Agent'
  ]);
  const [newAgentName, setNewAgentName] = useState('');

  const handleAddAgent = () => {
    if (newAgentName.trim()) {
      setAgentNames(prev => [...prev, newAgentName.trim()]);
      setNewAgentName('');
    }
  };

  const handleRemoveAgent = (index: number) => {
    setAgentNames(prev => prev.filter((_, i) => i !== index));
  };

  const handleSimulateStream = () => {
    if (agentNames.length > 0) {
      onSimulateStream(agentNames);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg border">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Agent Stream Control</h2>
      
      {/* Agent Configuration */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3 text-gray-700">Configure Agents</h3>
        
        <div className="space-y-2 mb-3 max-h-40 overflow-y-auto">
          {agentNames.map((name, index) => (
            <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
              <span className="text-sm">{name}</span>
              <button
                onClick={() => handleRemoveAgent(index)}
                className="text-red-500 hover:text-red-700 p-1"
                disabled={isStreaming}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        
        <div className="flex gap-2">
          <input
            type="text"
            value={newAgentName}
            onChange={(e) => setNewAgentName(e.target.value)}
            placeholder="Enter agent name..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isStreaming}
            onKeyPress={(e) => e.key === 'Enter' && handleAddAgent()}
          />
          <button
            onClick={handleAddAgent}
            disabled={!newAgentName.trim() || isStreaming}
            className="px-3 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Stream Controls */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3 text-gray-700">Stream Controls</h3>
        <div className="flex gap-3">
          <button
            onClick={handleSimulateStream}
            disabled={isStreaming || agentNames.length === 0}
            className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            <Plus className="w-4 h-4" />
            Simulate Stream
          </button>
          
          <button
            onClick={onStart}
            disabled={isStreaming || agentCount === 0}
            className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            <Play className="w-4 h-4" />
            Start Execution
          </button>
          
          <button
            onClick={onStop}
            disabled={!isStreaming}
            className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            <Square className="w-4 h-4" />
            Stop
          </button>
          
          <button
            onClick={onReset}
            disabled={isStreaming}
            className="flex items-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>

      {/* Status */}
      <div className="text-sm text-gray-600">
        <div>Status: {isStreaming ? 'Streaming' : 'Idle'}</div>
        <div>Agents: {agentCount}</div>
      </div>
    </div>
  );
};

export default ControlPanel;