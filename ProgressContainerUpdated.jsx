import React, { useEffect, useState, useCallback } from 'react';
import ReactFlow, {
  Node,
  Edge,
  addEdge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  MarkerType,
  Position
} from 'reactflow';
import 'reactflow/dist/style.css';

// Custom node styles
const nodeStyles = {
  start: {
    background: '#10B981',
    color: 'white',
    border: '2px solid #059669',
    borderRadius: '50%',
    width: 80,
    height: 80,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: 'bold'
  },
  agent: {
    background: '#3B82F6',
    color: 'white',
    border: '2px solid #2563EB',
    borderRadius: '12px',
    padding: '12px 16px',
    minWidth: '120px',
    textAlign: 'center',
    fontSize: '14px',
    fontWeight: '500'
  },
  activeAgent: {
    background: '#F59E0B',
    color: 'white',
    border: '2px solid #D97706',
    borderRadius: '12px',
    padding: '12px 16px',
    minWidth: '120px',
    textAlign: 'center',
    fontSize: '14px',
    fontWeight: '500',
    boxShadow: '0 0 20px rgba(245, 158, 11, 0.5)',
    animation: 'pulse 2s infinite'
  },
  completedAgent: {
    background: '#10B981',
    color: 'white',
    border: '2px solid #059669',
    borderRadius: '12px',
    padding: '12px 16px',
    minWidth: '120px',
    textAlign: 'center',
    fontSize: '14px',
    fontWeight: '500'
  },
  end: {
    background: '#EF4444',
    color: 'white',
    border: '2px solid #DC2626',
    borderRadius: '50%',
    width: 80,
    height: 80,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '12px',
    fontWeight: 'bold'
  }
};

// Custom Node Component
const CustomNode = ({ data, selected }) => {
  const getNodeStyle = () => {
    if (data.status === 'active') return nodeStyles.activeAgent;
    if (data.status === 'completed') return nodeStyles.completedAgent;
    if (data.type === 'start') return nodeStyles.start;
    if (data.type === 'end') return nodeStyles.end;
    return nodeStyles.agent;
  };

  return (
    <div style={getNodeStyle()}>
      <div>{data.label}</div>
      {data.status === 'active' && (
        <div style={{ fontSize: '10px', marginTop: '4px' }}>Processing...</div>
      )}
      {data.status === 'completed' && (
        <div style={{ fontSize: '10px', marginTop: '4px' }}>✓ Done</div>
      )}
    </div>
  );
};

const nodeTypes = {
  custom: CustomNode,
};

const ProgressContainer = ({ agentStatus, logs }) => {
  // Define the workflow nodes
  const initialNodes = [
    {
      id: 'start',
      type: 'custom',
      position: { x: 250, y: 50 },
      data: { label: 'START', type: 'start', status: 'completed' },
      sourcePosition: Position.Bottom,
    },
    {
      id: 'planner',
      type: 'custom',
      position: { x: 200, y: 150 },
      data: { label: 'Planner Agent', type: 'agent', status: 'idle' },
      sourcePosition: Position.Bottom,
      targetPosition: Position.Top,
    },
    {
      id: 'researcher',
      type: 'custom',
      position: { x: 100, y: 250 },
      data: { label: 'Research Agent', type: 'agent', status: 'idle' },
      sourcePosition: Position.Bottom,
      targetPosition: Position.Top,
    },
    {
      id: 'analyzer',
      type: 'custom',
      position: { x: 200, y: 350 },
      data: { label: 'Analysis Agent', type: 'agent', status: 'idle' },
      sourcePosition: Position.Bottom,
      targetPosition: Position.Top,
    },
    {
      id: 'writer',
      type: 'custom',
      position: { x: 300, y: 250 },
      data: { label: 'Writer Agent', type: 'agent', status: 'idle' },
      sourcePosition: Position.Bottom,
      targetPosition: Position.Top,
    },
    {
      id: 'reviewer',
      type: 'custom',
      position: { x: 200, y: 450 },
      data: { label: 'Review Agent', type: 'agent', status: 'idle' },
      sourcePosition: Position.Bottom,
      targetPosition: Position.Top,
    },
    {
      id: 'end',
      type: 'custom',
      position: { x: 250, y: 550 },
      data: { label: 'END', type: 'end', status: 'idle' },
      targetPosition: Position.Top,
    },
  ];

  // Define the workflow edges
  const initialEdges = [
    {
      id: 'start-planner',
      source: 'start',
      target: 'planner',
      type: 'smoothstep',
      animated: false,
      style: { stroke: '#6B7280', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#6B7280' },
    },
    {
      id: 'planner-researcher',
      source: 'planner',
      target: 'researcher',
      type: 'smoothstep',
      animated: false,
      style: { stroke: '#6B7280', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#6B7280' },
    },
    {
      id: 'planner-writer',
      source: 'planner',
      target: 'writer',
      type: 'smoothstep',
      animated: false,
      style: { stroke: '#6B7280', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#6B7280' },
    },
    {
      id: 'researcher-analyzer',
      source: 'researcher',
      target: 'analyzer',
      type: 'smoothstep',
      animated: false,
      style: { stroke: '#6B7280', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#6B7280' },
    },
    {
      id: 'writer-analyzer',
      source: 'writer',
      target: 'analyzer',
      type: 'smoothstep',
      animated: false,
      style: { stroke: '#6B7280', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#6B7280' },
    },
    {
      id: 'analyzer-reviewer',
      source: 'analyzer',
      target: 'reviewer',
      type: 'smoothstep',
      animated: false,
      style: { stroke: '#6B7280', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#6B7280' },
    },
    {
      id: 'reviewer-end',
      source: 'reviewer',
      target: 'end',
      type: 'smoothstep',
      animated: false,
      style: { stroke: '#6B7280', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#6B7280' },
    },
  ];

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Update nodes based on agent status
  useEffect(() => {
    if (agentStatus && Object.keys(agentStatus).length > 0) {
      setNodes((nds) =>
        nds.map((node) => {
          const agentName = node.data.label.toLowerCase().replace(' agent', '').replace(' ', '');
          let status = 'idle';
          
          // Map agent status to node status
          if (agentStatus[agentName] === true) {
            status = 'completed';
          } else if (agentStatus[agentName] === 'active' || agentStatus[agentName] === 'processing') {
            status = 'active';
          }
          
          return {
            ...node,
            data: { ...node.data, status }
          };
        })
      );
    }
  }, [agentStatus, setNodes]);

  // Update edges based on active agents
  useEffect(() => {
    if (agentStatus && Object.keys(agentStatus).length > 0) {
      setEdges((eds) =>
        eds.map((edge) => {
          const targetNode = nodes.find(n => n.id === edge.target);
          const sourceNode = nodes.find(n => n.id === edge.source);
          
          let isActive = false;
          let isCompleted = false;
          
          if (targetNode) {
            const agentName = targetNode.data.label.toLowerCase().replace(' agent', '').replace(' ', '');
            isActive = agentStatus[agentName] === 'active' || agentStatus[agentName] === 'processing';
            isCompleted = agentStatus[agentName] === true;
          }
          
          if (sourceNode) {
            const sourceAgentName = sourceNode.data.label.toLowerCase().replace(' agent', '').replace(' ', '');
            const sourceCompleted = agentStatus[sourceAgentName] === true;
            isCompleted = isCompleted || sourceCompleted;
          }
          
          return {
            ...edge,
            animated: isActive,
            style: {
              ...edge.style,
              stroke: isActive ? '#F59E0B' : isCompleted ? '#10B981' : '#6B7280',
              strokeWidth: isActive ? 3 : 2,
            },
            markerEnd: {
              ...edge.markerEnd,
              color: isActive ? '#F59E0B' : isCompleted ? '#10B981' : '#6B7280',
            },
          };
        })
      );
    }
  }, [agentStatus, nodes, setEdges]);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div className="progress-container">
      {/* Agent Workflow Graph */}
      <div className="workflow-section">
        <h2>Agent Workflow Progress</h2>
        <div className="workflow-graph">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            nodeTypes={nodeTypes}
            fitView
            fitViewOptions={{ padding: 0.2 }}
            minZoom={0.5}
            maxZoom={2}
            defaultViewport={{ x: 0, y: 0, zoom: 1 }}
          >
            <Background color="#f1f5f9" gap={20} />
            <Controls />
            <MiniMap 
              nodeColor={(node) => {
                if (node.data.status === 'active') return '#F59E0B';
                if (node.data.status === 'completed') return '#10B981';
                if (node.data.type === 'start') return '#10B981';
                if (node.data.type === 'end') return '#EF4444';
                return '#3B82F6';
              }}
              maskColor="rgba(255, 255, 255, 0.8)"
              style={{
                backgroundColor: '#f8fafc',
              }}
            />
          </ReactFlow>
        </div>
        
        {/* Status Legend */}
        <div className="status-legend">
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#6B7280' }}></div>
            <span>Idle</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#F59E0B' }}></div>
            <span>Active</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#10B981' }}></div>
            <span>Completed</span>
          </div>
        </div>
      </div>

      {/* Logs Section */}
      <div className="logs-section">
        <h2>Agent Console Logs</h2>
        <div className="logs-list" id="logs-list">
          {logs && logs.length > 0 ? (
            logs.map((log, index) => (
              <div key={index} className="log-entry">{log}</div>
            ))
          ) : (
            <p>Loading Logs...</p>
          )}
        </div>
      </div>

      <style jsx>{`
        .progress-container {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          padding: 1rem;
          max-width: 100%;
          height: 100vh;
        }

        .workflow-section {
          flex: 1;
          display: flex;
          flex-direction: column;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }

        .workflow-section h2 {
          margin: 0;
          padding: 1.5rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          font-size: 1.25rem;
          font-weight: 600;
        }

        .workflow-graph {
          flex: 1;
          height: 500px;
          position: relative;
        }

        .status-legend {
          display: flex;
          gap: 1.5rem;
          padding: 1rem 1.5rem;
          background: #f8fafc;
          border-top: 1px solid #e2e8f0;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          color: #475569;
        }

        .legend-color {
          width: 12px;
          height: 12px;
          border-radius: 50%;
        }

        .logs-section {
          max-height: 300px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }

        .logs-section h2 {
          margin: 0;
          padding: 1.5rem;
          background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
          color: white;
          font-size: 1.25rem;
          font-weight: 600;
        }

        .logs-list {
          max-height: 200px;
          overflow-y: auto;
          padding: 1rem;
        }

        .log-entry {
          padding: 0.75rem;
          margin-bottom: 0.5rem;
          background: #f8fafc;
          border-left: 4px solid #3b82f6;
          border-radius: 0 4px 4px 0;
          font-family: 'Monaco', 'Menlo', monospace;
          font-size: 0.875rem;
          line-height: 1.5;
          color: #1e293b;
        }

        .log-entry:last-child {
          margin-bottom: 0;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.7;
          }
        }

        /* Responsive design */
        @media (max-width: 768px) {
          .progress-container {
            padding: 0.5rem;
            gap: 1rem;
          }
          
          .workflow-graph {
            height: 400px;
          }
          
          .status-legend {
            flex-wrap: wrap;
            gap: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default ProgressContainer;
