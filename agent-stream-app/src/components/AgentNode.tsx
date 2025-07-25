import React from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { CheckCircle, Play, AlertCircle, Loader2 } from 'lucide-react';
import { Agent } from '../types/Agent';

interface AgentNodeData extends Agent {}

const AgentNode: React.FC<NodeProps<AgentNodeData>> = ({ data }) => {
  const getStatusIcon = () => {
    switch (data.status) {
      case 'running':
        return <Loader2 className="w-5 h-5 animate-spin text-blue-500" />;
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Play className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = () => {
    switch (data.status) {
      case 'running':
        return 'border-blue-500 bg-blue-50 shadow-blue-200';
      case 'completed':
        return 'border-green-500 bg-green-50 shadow-green-200';
      case 'error':
        return 'border-red-500 bg-red-50 shadow-red-200';
      default:
        return 'border-gray-300 bg-white shadow-gray-200';
    }
  };

  const getProgressBar = () => {
    if (data.status === 'running' && data.progress !== undefined) {
      return (
        <div className="w-full bg-gray-200 rounded-full h-1 mt-2">
          <div 
            className="bg-blue-500 h-1 rounded-full transition-all duration-300"
            style={{ width: `${data.progress}%` }}
          />
        </div>
      );
    }
    return null;
  };

  const getExecutionTime = () => {
    if (data.startTime && data.endTime) {
      const duration = data.endTime.getTime() - data.startTime.getTime();
      return `${(duration / 1000).toFixed(1)}s`;
    }
    return null;
  };

  return (
    <div 
      className={`
        px-4 py-3 rounded-lg border-2 min-w-200 transition-all duration-300 shadow-lg
        ${getStatusColor()}
        ${data.status === 'running' ? 'animate-pulse' : ''}
      `}
    >
      <Handle type="target" position={Position.Top} />
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {getStatusIcon()}
          <span className="font-medium text-gray-800">{data.name}</span>
        </div>
        {data.status === 'completed' && (
          <span className="text-xs text-gray-500">
            {getExecutionTime()}
          </span>
        )}
      </div>
      
      {getProgressBar()}
      
      {data.status === 'running' && (
        <div className="text-xs text-blue-600 mt-1">
          Executing...
        </div>
      )}
      
      {data.status === 'error' && data.error && (
        <div className="text-xs text-red-600 mt-1 truncate">
          Error: {data.error}
        </div>
      )}
      
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default AgentNode;