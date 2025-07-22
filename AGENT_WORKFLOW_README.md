# Agent Workflow Progress Component

This is an updated React component that displays an agent workflow graph similar to LangSmith Studio, using React Flow for visualization.

## Features

- **Vertical workflow layout** with START and END nodes
- **Real-time agent status updates** with streaming support
- **Animated edges** for active agents
- **Color-coded nodes** based on agent status:
  - Gray: Idle
  - Orange: Active/Processing (with pulse animation)
  - Green: Completed
- **Interactive graph** with zoom, pan, and minimap
- **Status legend** for easy understanding
- **Responsive design** for different screen sizes

## Installation

1. Install the required dependencies:
```bash
npm install react react-dom reactflow
```

## Usage

```jsx
import ProgressContainer from './ProgressContainerUpdated';

// Example agent status object
const agentStatus = {
  planner: true,        // completed
  researcher: 'active', // currently processing
  analyzer: false,      // idle
  writer: false,        // idle
  reviewer: false,      // idle
};

// Example logs array
const logs = [
  "Planner Agent: Task planning completed",
  "Research Agent: Starting data collection...",
  "Research Agent: Processing documents..."
];

function App() {
  return (
    <ProgressContainer 
      agentStatus={agentStatus} 
      logs={logs} 
    />
  );
}
```

## Agent Status Format

The `agentStatus` prop should be an object where:
- Keys are agent names (lowercase, without "agent" suffix)
- Values can be:
  - `true`: Agent completed
  - `'active'` or `'processing'`: Agent is currently running
  - `false` or any other value: Agent is idle

Example:
```javascript
{
  planner: true,           // Planner Agent completed
  researcher: 'active',    // Research Agent is active
  analyzer: false,         // Analysis Agent is idle
  writer: 'processing',    // Writer Agent is processing
  reviewer: false          // Review Agent is idle
}
```

## Workflow Structure

The component displays a predefined workflow with these agents:
1. **START** (always completed)
2. **Planner Agent**
3. **Research Agent** and **Writer Agent** (parallel)
4. **Analysis Agent** (receives input from both Research and Writer)
5. **Review Agent**
6. **END**

## Customization

To modify the workflow structure, edit the `initialNodes` and `initialEdges` arrays in the component:

- **Nodes**: Define agent positions, labels, and types
- **Edges**: Define connections between agents
- **Styling**: Modify `nodeStyles` object for different appearances

## CSS Styling

The component uses inline styles with CSS-in-JS. Key style features:
- Gradient backgrounds for section headers
- Pulse animation for active nodes
- Smooth transitions and hover effects
- Responsive breakpoints for mobile devices

## Dependencies

- `react`: ^18.2.0
- `react-dom`: ^18.2.0
- `reactflow`: ^11.10.1

## Browser Support

This component works in all modern browsers that support:
- ES6+ JavaScript features
- CSS Grid and Flexbox
- CSS animations and transforms
