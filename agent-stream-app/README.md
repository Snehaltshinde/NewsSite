# Agent Stream Visualizer

A React application that visualizes streaming agents using React Flow. This project demonstrates real-time agent execution with visual feedback, progress tracking, and completion states.

## Features

- **Real-time Agent Streaming**: Simulate receiving agent names from a stream
- **Visual Execution Flow**: See agents execute with animated progress indicators
- **State Management**: Track agent states (idle, running, completed, error)
- **Interactive Controls**: Start, stop, and reset agent execution
- **Modern UI**: Built with React Flow, Tailwind CSS, and Lucide React icons

## Technologies Used

- **React 18** with TypeScript
- **React Flow** for flow diagrams and node visualization
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Custom Hooks** for state management

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## How to Use

### 1. Configure Agents
- Use the control panel to add or remove agent names
- These represent the agents that will be streamed and executed

### 2. Simulate Stream
- Click "Simulate Stream" to add agents to the flow diagram one by one
- This simulates receiving agent names from a real stream

### 3. Start Execution
- Click "Start Execution" to begin running the agents
- Watch as they execute with progress indicators and visual feedback

### 4. Visual States
- **Idle** (Gray): Agent is waiting to be executed
- **Running** (Blue with spinner): Agent is currently executing with progress bar
- **Completed** (Green with checkmark): Agent has finished successfully
- **Error** (Red with alert): Agent encountered an error

## Project Structure

```
src/
├── components/
│   ├── AgentNode.tsx          # Custom React Flow node component
│   ├── AgentFlowDiagram.tsx   # Main flow diagram component
│   └── ControlPanel.tsx       # Control panel for managing streams
├── hooks/
│   └── useAgentStream.ts      # Custom hook for agent state management
├── types/
│   └── Agent.ts               # TypeScript interfaces
├── App.tsx                    # Main application component
└── index.tsx                  # Application entry point
```

## Key Components

### AgentNode
A custom React Flow node that displays:
- Agent name and status icon
- Progress bar during execution
- Execution time on completion
- Visual state changes with animations

### useAgentStream Hook
Manages agent state including:
- Agent initialization and streaming simulation
- Execution flow with realistic timing
- Progress tracking and state updates
- Stream control (start, stop, reset)

### AgentFlowDiagram
React Flow integration with:
- Dynamic node and edge updates
- Animated connections during execution
- Mini-map for navigation
- Background and controls

## Customization

You can customize the application by:

1. **Adding new agent states** in `types/Agent.ts`
2. **Modifying execution timing** in `useAgentStream.ts`
3. **Changing visual styles** in component files
4. **Adding new node types** by extending the React Flow setup

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Future Enhancements

- WebSocket integration for real streaming
- Agent dependency management
- Error handling and retry mechanisms
- Export/import of agent configurations
- Performance metrics and analytics
- Custom node types for different agent categories

## License

This project is open source and available under the [MIT License](LICENSE).
