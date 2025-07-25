import React from 'react';
import { ReactFlowProvider } from 'reactflow';
import AgentFlowDiagram from './components/AgentFlowDiagram';
import ControlPanel from './components/ControlPanel';
import { useAgentStream } from './hooks/useAgentStream';
import './App.css';

function App() {
  const {
    agents,
    isStreaming,
    startStreaming,
    stopStreaming,
    resetAgents,
    simulateAgentStream,
  } = useAgentStream();

  return (
    <div className="App min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-3xl font-bold text-gray-900">
            Agent Stream Visualizer
          </h1>
          <p className="text-gray-600 mt-1">
            Real-time visualization of streaming agent execution using React Flow
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-4 gap-6 app-layout">
          {/* Control Panel */}
          <div className="lg:col-span-1">
            <ControlPanel
              isStreaming={isStreaming}
              onStart={startStreaming}
              onStop={stopStreaming}
              onReset={resetAgents}
              onSimulateStream={simulateAgentStream}
              agentCount={agents.length}
            />
          </div>

          {/* Flow Diagram */}
          <div className="lg:col-span-3 bg-white rounded-lg shadow-lg border flow-container">
            <ReactFlowProvider>
              <AgentFlowDiagram agents={agents} />
            </ReactFlowProvider>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-6 bg-white p-6 rounded-lg shadow-lg border">
          <h2 className="text-lg font-semibold mb-3 text-gray-800">How to Use</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <h3 className="font-medium mb-2">1. Configure Agents</h3>
              <p>Add or remove agent names in the control panel. These represent the agents that will be streamed.</p>
            </div>
            <div>
              <h3 className="font-medium mb-2">2. Simulate Stream</h3>
              <p>Click "Simulate Stream" to add agents to the flow diagram one by one, simulating a real stream.</p>
            </div>
            <div>
              <h3 className="font-medium mb-2">3. Start Execution</h3>
              <p>Click "Start Execution" to begin running the agents. Watch as they execute with progress indicators.</p>
            </div>
            <div>
              <h3 className="font-medium mb-2">4. Visual Feedback</h3>
              <p>Agents show different states: idle (gray), running (blue with spinner), completed (green with checkmark).</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
