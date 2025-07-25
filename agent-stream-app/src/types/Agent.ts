export interface Agent {
  id: string;
  name: string;
  status: 'idle' | 'running' | 'completed' | 'error';
  progress?: number;
  startTime?: Date;
  endTime?: Date;
  error?: string;
}

export interface AgentNode extends Agent {
  position: { x: number; y: number };
  type: 'agent';
}

export interface StreamEvent {
  type: 'agent_start' | 'agent_progress' | 'agent_complete' | 'agent_error';
  agentName: string;
  timestamp: Date;
  data?: any;
}