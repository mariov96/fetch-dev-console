import React from 'react';
import { FetchDevConsole, initConsoleCapture, testConsoleCapture } from 'fetch-dev-console';

// Initialize console capture
initConsoleCapture({
  suppressPatterns: [
    'react-beautiful-dnd',
    'Support for defaultProps will be removed',
    'Your custom suppression pattern here'
  ],
  maxLogs: 1000
});

const ExampleApp: React.FC = () => {
  const handleTestConsole = () => {
    // Generate some test console messages
    testConsoleCapture();
    
    // Add some custom messages
    console.log('This is a custom log message');
    console.warn('This is a custom warning');
    console.error('This is a custom error for testing');
  };

  const handleClearConsole = () => {
    // Clear the browser console (not our captured logs)
    console.clear();
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>🔍 FetchDevConsole Demo</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={handleTestConsole}
          style={{ 
            padding: '10px 20px', 
            marginRight: '10px',
            backgroundColor: '#1976d2',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Generate Test Console Messages
        </button>
        
        <button 
          onClick={handleClearConsole}
          style={{ 
            padding: '10px 20px',
            backgroundColor: '#d32f2f',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Clear Browser Console
        </button>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h2>📖 Instructions:</h2>
        <ol>
          <li>Click "Generate Test Console Messages" to create some console output</li>
          <li>Look for the floating FetchDevConsole button in the bottom-right corner</li>
          <li>Hover over the button to see the expanded menu</li>
          <li>Click to copy console messages to clipboard</li>
          <li>Use the dropdown menu to choose between all messages or errors only</li>
        </ol>
      </div>

      <div style={{ 
        padding: '20px', 
        backgroundColor: '#f5f5f5', 
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <h3>✨ Features Demonstrated:</h3>
        <ul>
          <li>✅ Automatic console message capture</li>
          <li>✅ Error/warning filtering and counting</li>
          <li>✅ Compact floating UI that expands on hover</li>
          <li>✅ One-click clipboard copy with context</li>
          <li>✅ Built-in third-party warning suppression</li>
          <li>✅ Customizable positioning and theming</li>
        </ul>
      </div>

      {/* The FetchDevConsole component - this adds the floating button */}
      <FetchDevConsole 
        position="bottom-right"
        theme="auto"
        size="medium"
      />
    </div>
  );
};

export default ExampleApp;
