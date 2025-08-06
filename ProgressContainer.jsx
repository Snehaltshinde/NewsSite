import React, { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import ReactFlow, {
  // Controls,
  Background,
  useNodesState,
  useEdgesState,
  Position,
  Handle,
  MarkerType
  // useReactFlow
} from 'reactflow';
// import { useReactFlow } from 'reactflow';
import 'reactflow/dist/style.css';

const debounce = (func, wait) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

// Custom node component for agent nodes
const AgentNode = ({ data, selected }) => {
  const getNodeStyle = () => {
    const baseStyle = {
      padding: '12px 16px',
      borderRadius: '8px',
      border: '2px solid',
      backgroundColor: 'white',
      minWidth: '140px',
      textAlign: 'center',
      fontSize: '14px',
      fontWeight: '500',
      position: 'relative',
      transition: 'all 0.3s ease'
    };

    if (data.status === 'completed') {
      return {
        ...baseStyle,
        borderColor: '#4CAF50',
        backgroundColor: '#E8F5E8',
        color: '#2E7D32'
      };
    } else if (data.status === 'active') {
      return {
        ...baseStyle,
        borderColor: '#FF9800',
        backgroundColor: '#FFF3E0',
        color: '#E65100',
        boxShadow: '0 0 10px rgba(255, 152, 0, 0.4)'
      };
    } else {
      return {
        ...baseStyle,
        borderColor: '#E0E0E0',
        backgroundColor: '#F5F5F5',
        color: '#666'
      };
    }
  };

  return (
    <div style={getNodeStyle()}>
      <div>{data.label}</div>
      {data.status === 'completed' && (
        <div style={{
          position: 'absolute',
          top: '-5px',
          right: '-5px',
          backgroundColor: '#4CAF50',
          borderRadius: '50%',
          width: '20px',
          height: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '12px'
        }}>
          ✓
        </div>
      )}
      {data.status === 'active' && (
        <div style={{
          position: 'absolute',
          top: '-5px',
          right: '-5px',
          backgroundColor: '#FF9800',
          borderRadius: '50%',
          width: '20px',
          height: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'pulse 2s infinite'
        }}>
          <div style={{
            width: '8px',
            height: '8px',
            backgroundColor: 'white',
            borderRadius: '50%'
          }} />
        </div>
      )}

      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

const nodeTypes = {
  agentNode: AgentNode,
};

const ProgressContainer = ({ agentStatus = {}, logs = [] }) => {
  // Define default agents list with your specified agents
  const DEFAULT_AGENTS = [
    'query_exploration_agent',
    'table_listing_agent', 
    'DataProcessor',
    'schema_agent',
    'ReportGenerator',
    'query_generator_agent',
    'query_checker_agent',
    'dryrun_query_agent',
    'feedback_simulator_agent',
    'query_executor_agent',
    'final_response_agent'
  ];

  // Track the execution path based on agent status changes
  const [executionPath, setExecutionPath] = useState([]);
  const [previousAgentStatus, setPreviousAgentStatus] = useState({});
  const previousAgentStatusRef = useRef({});

  // Hardcoded edges configuration
  const HARDCODED_EDGES = [
    { source: 'start', target: 'query_exploration_agent' },
    { source: 'start', target: 'table_listing_agent' },
    { source: 'query_exploration_agent', target: 'DataProcessor' },
    { source: 'query_exploration_agent', target: 'schema_agent' },
    { source: 'table_listing_agent', target: 'query_generator_agent' },
    { source: 'DataProcessor', target: 'query_checker_agent' },
    { source: 'schema_agent', target: 'query_generator_agent' },
    { source: 'query_executor_agent', target: 'final_response_agent' },
    { source: 'ReportGenerator', target: 'dryrun_query_agent' },
    { source: 'dryrun_query_agent', target: 'feedback_simulator_agent' },
    { source: 'query_executor_agent', target: 'query_generator_agent' },
    { source: 'query_generator_agent', target: 'query_checker_agent' },
    { source: 'query_checker_agent', target: 'query_executor_agent' },
    { source: 'feedback_simulator_agent', target: 'end' },
    { source: 'query_executor_agent', target: 'end' },
    { source: 'final_response_agent', target: 'end' },
    { source: 'query_generator_agent', target: 'final_response_agent' },
  ];

  // Create initial nodes once
  const createInitialNodes = useCallback(() => {
    const agents = DEFAULT_AGENTS;
    const nodes = [
      {
        id: 'start',
        type: 'input',
        data: { label: 'Start' },
        position: { x: 400, y: 50 },
        style: {
          backgroundColor: '#E3F2FD',
          border: '2px solid #2196F3',
          borderRadius: '20px',
          padding: '10px 20px'
        }
      }
    ];

    // Create alternating left-right layout
    agents.forEach((agent, index) => {
      const isLeft = index % 2 === 0;
      const xPosition = isLeft ? 200 : 600;
      const yPosition = 150 + Math.floor(index / 2) * 150;
      
      nodes.push({
        id: agent,
        type: 'agentNode',
        data: { 
          label: agent.replace(/_/g, ' ').replace(/([A-Z])/g, ' $1').trim(),
          status: 'pending'
        },
        position: { x: xPosition, y: yPosition },
        sourcePosition: isLeft ? Position.Right : Position.Left,
        targetPosition: isLeft ? Position.Left : Position.Right,
      });
    });

    // Add end node
    nodes.push({
      id: 'end',
      type: 'output',
      data: { label: 'End' },
      position: { x: 400, y: 150 + Math.ceil(agents.length / 2) * 150 + 50 },
      style: {
        backgroundColor: '#E8F5E8',
        border: '2px solid #4CAF50',
        borderRadius: '20px',
        padding: '10px 20px'
      }
    });

    return nodes;
  }, []);

  // Create initial static edges once
  const createInitialEdges = useCallback(() => {
    const edges = [];

    HARDCODED_EDGES.forEach((edgeConfig, index) => {
      const { source, target } = edgeConfig;
      edges.push({
        id: `static-${source}-to-${target}-${index}`,
        source: source,
        target: target,
        type: 'smoothstep',
        markerEnd: {
          type: MarkerType.ArrowClosed,
          width: 20,
          height: 20,
          color: '#999',
        },
        animated: false,
        style: {
          stroke: '#ccc',
          strokeWidth: 1,
        }
      });
    });

    return edges;
  }, []);

  const [nodes, setNodes, onNodesChange] = useNodesState(createInitialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(createInitialEdges);

  // Debounced function to update execution path
  const debouncedUpdateExecutionPath = useMemo(
    () => debounce((newAgentStatus) => {
      const activeAgents = Object.keys(newAgentStatus).filter(agent => 
        newAgentStatus[agent] === 'completed' || newAgentStatus[agent] === true
      );
      const sortedActiveAgents = activeAgents.sort((a, b) => 
        DEFAULT_AGENTS.indexOf(a) - DEFAULT_AGENTS.indexOf(b)
      );
      setExecutionPath(sortedActiveAgents);
      previousAgentStatusRef.current = { ...newAgentStatus };
    }, 100),
    []
  );

  // Update execution path when agentStatus changes
  useEffect(() => {
    const currentActiveCount = Object.values(agentStatus).filter(status => 
      status === true || status === 'completed'
    ).length;
    const previousActiveCount = Object.values(previousAgentStatusRef.current).filter(status => 
      status === true || status === 'completed'
    ).length;

    if (currentActiveCount < previousActiveCount || 
        (currentActiveCount === 1 && previousActiveCount === 0)) {
      setExecutionPath([]);
    }

    debouncedUpdateExecutionPath(agentStatus);
  }, [agentStatus, debouncedUpdateExecutionPath]);

  // Update only specific nodes when their status changes
  useEffect(() => {
    const changedAgents = Object.keys(agentStatus).filter(agent => 
      agentStatus[agent] !== previousAgentStatusRef.current[agent]
    );

    if (changedAgents.length > 0) {
      setNodes((prevNodes) =>
        prevNodes.map((node) => {
          if (changedAgents.includes(node.id)) {
            let status = 'pending';
            if (agentStatus[node.id] === true) {
              status = 'active';
            } else if (agentStatus[node.id] === 'completed') {
              status = 'completed';
            }
            
            return {
              ...node,
              data: {
                ...node.data,
                status: status
              }
            };
          }
          return node;
        })
      );
    }
  }, [agentStatus, setNodes]);

  // Update execution path edges only when executionPath or agentStatus changes
  useEffect(() => {
    if (executionPath.length === 0) {
      // Remove all execution path edges, keep only static edges
      setEdges((prevEdges) => 
        prevEdges.filter(edge => edge.id.startsWith('static-'))
      );
      return;
    }

    setEdges((prevEdges) => {
      // Keep static edges and build new execution path edges
      const staticEdges = prevEdges.filter(edge => edge.id.startsWith('static-'));
      const newExecutionEdges = [];

      // Start to first agent edge
      if (executionPath.length > 0) {
        newExecutionEdges.push({
          id: 'exec-start-to-first',
          source: 'start',
          target: executionPath[0],
          type: 'smoothstep',
          markerEnd: {
            type: MarkerType.ArrowClosed,
            width: 20,
            height: 20,
            color: '#FF9800',
          },
          animated: true,
          style: {
            stroke: '#FF9800',
            strokeWidth: 3,
            strokeDasharray: '5,5'
          }
        });

        // Create edges between agents in execution path
        for (let i = 0; i < executionPath.length - 1; i++) {
          const sourceAgent = executionPath[i];
          const targetAgent = executionPath[i + 1];
          const isSourceCompleted = agentStatus[sourceAgent] === 'completed';
          const isTargetActive = agentStatus[targetAgent] === true;
          const isTargetCompleted = agentStatus[targetAgent] === 'completed';
          
          newExecutionEdges.push({
            id: `exec-${sourceAgent}-to-${targetAgent}`,
            source: sourceAgent,
            target: targetAgent,
            type: 'smoothstep',
            markerEnd: {
              type: MarkerType.ArrowClosed,
              width: 20,
              height: 20,
              color: isTargetCompleted ? '#4CAF50' : '#FF9800',
            },
            animated: isSourceCompleted || isTargetActive || isTargetCompleted,
            style: {
              stroke: isTargetCompleted ? '#4CAF50' : '#FF9800',
              strokeWidth: 3,
              strokeDasharray: isTargetCompleted ? 'none' : '5,5'
            }
          });
        }

        // Edge from last agent to end
        const lastAgent = executionPath[executionPath.length - 1];
        if (lastAgent && agentStatus[lastAgent] === 'completed') {
          newExecutionEdges.push({
            id: 'exec-last-to-end',
            source: lastAgent,
            target: 'end',
            type: 'smoothstep',
            markerEnd: {
              type: MarkerType.ArrowClosed,
              width: 20,
              height: 20,
              color: '#4CAF50',
            },
            animated: true,
            style: {
              stroke: '#4CAF50',
              strokeWidth: 3
            }
          });
        }
      }

      return [...staticEdges, ...newExecutionEdges];
    });
  }, [executionPath, agentStatus, setEdges]);

  // Handle ResizeObserver error
  useEffect(() => {
    const originalOnError = window.onerror;
    window.onerror = function (message) {
      if (message.includes('ResizeObserver loop completed with undelivered notifications.')) {
        return true;
      }
      return originalOnError ? originalOnError.apply(this, arguments) : false;
    };
    return () => {
      window.onerror = originalOnError;
    };
  }, []);

  const onConnect = useCallback((params) => {
    // Prevent manual connections
  }, []);

  return (
    <div className="progress-container" style={{ height: '100%', width: '100%' }}>
      <div className="logs-section">
        <h2>SRU Agent Workflow Progress</h2>
        <div className="logs-list" id="progress-list">
          {nodes.length > 0 ? (
            <div style={{ height: '500px', width: '100%', position: 'relative' }}>
              <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                nodeTypes={nodeTypes}
                fitView
                fitViewOptions={{ padding: 0.2 }}
                minZoom={0.4}
                maxZoom={1.5}
              >
                {/* <Controls /> */}
                <Background variant="dots" gap={20} size={1} color="#f0f0f0" />
              </ReactFlow>
            </div>
          ) : (
            <p>Loading agent workflow...</p>
          )}
        </div>

        {/* Logs Section */}
        <div className="logs-section">
          <h2>SRU Agent Console Logs</h2>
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
      </div>
      
      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.1);
          }
        }

        @keyframes dash {
          to {
            stroke-dashoffset: -10;
          }
        }

        .react-flow__edge-path {
          transition: stroke 0.3s ease;
        }

        .react-flow__node {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .react-flow__controls {
          background: white;
          border: 1px solid #e9ecef;
          borderRadius: 8px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }

        .react-flow__controls button {
          border: none;
          background: white;
          color: #333;
          font-size: 16px;
        }

        .react-flow__controls button:hover {
          background: #f8f9fa;
        }

        .progress-container {
          height: 100%;
          width: 100%;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default ProgressContainer;