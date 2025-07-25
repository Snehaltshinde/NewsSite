import React, { useMemo, useCallback } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  ConnectionMode,
} from 'reactflow';
import 'reactflow/dist/style.css';
import AgentNode from './AgentNode';
import { Agent } from '../types/Agent';

interface AgentFlowDiagramProps {
  agents: Agent[];
}

const nodeTypes = {
  agent: AgentNode,
};

const AgentFlowDiagram: React.FC<AgentFlowDiagramProps> = ({ agents }) => {
  // Convert agents to React Flow nodes
  const initialNodes: Node[] = useMemo(() => {
    return agents.map((agent, index) => ({
      id: agent.id,
      type: 'agent',
      position: { 
        x: 50 + (index % 3) * 250, // 3 columns
        y: 50 + Math.floor(index / 3) * 150 // New row every 3 agents
      },
      data: agent,
    }));
  }, [agents]);

  // Create edges to show flow between agents
  const initialEdges: Edge[] = useMemo(() => {
    if (agents.length <= 1) return [];
    
    return agents.slice(0, -1).map((agent, index) => ({
      id: `edge-${index}`,
      source: agent.id,
      target: agents[index + 1].id,
      type: 'smoothstep',
      animated: agents[index].status === 'running' || agents[index].status === 'completed',
      style: {
        stroke: agents[index].status === 'completed' ? '#10b981' : 
                agents[index].status === 'running' ? '#3b82f6' : '#9ca3af',
        strokeWidth: 2,
      },
    }));
  }, [agents]);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Update nodes when agents change
  React.useEffect(() => {
    setNodes(initialNodes);
  }, [initialNodes, setNodes]);

  // Update edges when agents change
  React.useEffect(() => {
    setEdges(initialEdges);
  }, [initialEdges, setEdges]);

  const onConnect = useCallback(() => {
    // Prevent manual connections
  }, []);

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        connectionMode={ConnectionMode.Loose}
        fitView
        attributionPosition="bottom-left"
      >
        <Background />
        <Controls />
        <MiniMap 
          nodeColor={(node) => {
            const agent = node.data as Agent;
            switch (agent.status) {
              case 'running': return '#3b82f6';
              case 'completed': return '#10b981';
              case 'error': return '#ef4444';
              default: return '#9ca3af';
            }
          }}
          nodeStrokeWidth={3}
          zoomable
          pannable
        />
      </ReactFlow>
    </div>
  );
};

export default AgentFlowDiagram;