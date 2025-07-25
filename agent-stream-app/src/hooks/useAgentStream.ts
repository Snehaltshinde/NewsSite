import { useState, useCallback, useRef } from 'react';
import { Agent } from '../types/Agent';

export const useAgentStream = () => {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const streamTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize agents from a list of agent names
  const initializeAgents = useCallback((agentNames: string[]) => {
    const initialAgents: Agent[] = agentNames.map((name, index) => ({
      id: `agent-${index}`,
      name,
      status: 'idle',
      progress: 0,
    }));
    setAgents(initialAgents);
  }, []);

  // Simulate agent execution with realistic timing
  const executeAgent = useCallback((agentId: string) => {
    setAgents(prev => prev.map(agent => 
      agent.id === agentId 
        ? { ...agent, status: 'running', startTime: new Date(), progress: 0 }
        : agent
    ));

    // Simulate progress updates
    let progress = 0;
    const progressInterval = setInterval(() => {
      progress += Math.random() * 20; // Random progress increments
      if (progress >= 100) {
        progress = 100;
        clearInterval(progressInterval);
        
        // Complete the agent
        setAgents(prev => prev.map(agent => 
          agent.id === agentId 
            ? { 
                ...agent, 
                status: 'completed', 
                progress: 100, 
                endTime: new Date() 
              }
            : agent
        ));
      } else {
        setAgents(prev => prev.map(agent => 
          agent.id === agentId 
            ? { ...agent, progress }
            : agent
        ));
      }
    }, 200 + Math.random() * 300); // Random intervals between 200-500ms

  }, []);

  // Start streaming simulation
  const startStreaming = useCallback(() => {
    if (agents.length === 0) return;
    
    setIsStreaming(true);
    let currentIndex = 0;

    const executeNext = () => {
      if (currentIndex < agents.length) {
        executeAgent(agents[currentIndex].id);
        currentIndex++;
        
        // Wait for current agent to complete before starting next one
        streamTimeoutRef.current = setTimeout(() => {
          executeNext();
        }, 2000 + Math.random() * 2000); // 2-4 seconds between agents
      } else {
        setIsStreaming(false);
      }
    };

    executeNext();
  }, [agents, executeAgent]);

  // Stop streaming
  const stopStreaming = useCallback(() => {
    setIsStreaming(false);
    if (streamTimeoutRef.current) {
      clearTimeout(streamTimeoutRef.current);
    }
  }, []);

  // Reset all agents
  const resetAgents = useCallback(() => {
    setAgents(prev => prev.map(agent => ({
      ...agent,
      status: 'idle',
      progress: 0,
      startTime: undefined,
      endTime: undefined,
      error: undefined,
    })));
    setIsStreaming(false);
    if (streamTimeoutRef.current) {
      clearTimeout(streamTimeoutRef.current);
    }
  }, []);

  // Simulate receiving agent names from a stream
  const simulateAgentStream = useCallback((agentNames: string[]) => {
    // Reset first
    setAgents([]);
    
    // Add agents one by one to simulate streaming
    agentNames.forEach((name, index) => {
      setTimeout(() => {
        setAgents(prev => [...prev, {
          id: `agent-${index}`,
          name,
          status: 'idle',
          progress: 0,
        }]);
      }, index * 500); // Add each agent with 500ms delay
    });
  }, []);

  return {
    agents,
    isStreaming,
    initializeAgents,
    startStreaming,
    stopStreaming,
    resetAgents,
    simulateAgentStream,
  };
};