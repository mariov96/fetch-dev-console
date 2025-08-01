// Console capture core functionality
import { InitOptions } from './types';

// Cast window to avoid TypeScript conflicts
const globalWindow = window as any;

const DEFAULT_SUPPRESS_PATTERNS = [
  'Support for defaultProps will be removed from memo components',
  'react-beautiful-dnd',
  'Unable to find draggable with id'
];

export function initConsoleCapture(options: InitOptions = {}) {
  const { 
    suppressPatterns = DEFAULT_SUPPRESS_PATTERNS, 
    maxLogs = 1000 
  } = options;

  // Only initialize if not already done
  if (!globalWindow.consoleCapture || !globalWindow.consoleCapture.initialized) {
    globalWindow.consoleCapture = {
      logs: [],
      originalMethods: {},
      hasErrors: false,
      initialized: true
    };

    // Store and override console methods only once
    (['log', 'error', 'warn', 'info', 'debug'] as const).forEach(method => {
      globalWindow.consoleCapture.originalMethods[method] = console[method];
      console[method] = function(...args: any[]) {
        // Suppress known third-party warnings
        if (method === 'error' || method === 'warn') {
          const message = args[0];
          if (typeof message === 'string') {
            // Check against suppress patterns
            const shouldSuppress = suppressPatterns.some(pattern => 
              message.includes(pattern)
            );
            if (shouldSuppress) {
              return; // Suppress these warnings completely
            }
          }
        }
        
        // Call original method first
        globalWindow.consoleCapture.originalMethods[method].apply(console, args);
        
        // Track if we have errors
        if (method === 'error') {
          globalWindow.consoleCapture.hasErrors = true;
        }
        
        // Store the output
        globalWindow.consoleCapture.logs.push({
          type: method.toUpperCase(),
          timestamp: new Date().toISOString(),
          message: args.map(arg => 
            typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
          ).join(' ')
        });
        
        // Limit stored logs to prevent memory issues
        if (globalWindow.consoleCapture.logs.length > maxLogs) {
          globalWindow.consoleCapture.logs = globalWindow.consoleCapture.logs.slice(-maxLogs);
        }
      };
    });
  }

  // Make test functions available globally for debugging
  globalWindow.testConsoleCapture = function() {
    console.log('Testing FetchDevConsole system...');
    console.warn('This is a test warning');
    console.error('This is a test error to trigger the copy button');
    console.info('FetchDevConsole test completed');
    return 'Test console messages generated';
  };

  // Copy function with URL info and filtering options
  globalWindow.copyAllConsole = async function(errorsOnly = false) {
    const currentUrl = window.location.href;
    const referrer = document.referrer || 'Direct navigation';
    const timestamp = new Date().toISOString();
    
    // Filter logs based on preference (errors only or all)
    const filteredLogs = errorsOnly 
      ? globalWindow.consoleCapture.logs.filter((log: any) => log.type === 'ERROR' || log.type === 'WARN')
      : globalWindow.consoleCapture.logs;
    
    // Create header with context information
    const header = `=== CONSOLE OUTPUT CAPTURED BY FETCHDEVCONSOLE ===
This console was copied from: ${currentUrl}
Referrer page: ${referrer}
Captured at: ${timestamp}
Filter: ${errorsOnly ? 'Errors and Warnings Only' : 'All Console Messages'}
Total messages: ${filteredLogs.length}
${errorsOnly ? `(${globalWindow.consoleCapture.logs.length - filteredLogs.length} other messages filtered out)` : ''}
=======================================

`;
    
    const logOutput = filteredLogs
      .map((log: any) => `[${log.timestamp}] ${log.type}: ${log.message}`)
      .join('\n');
    
    const output = header + logOutput;
    
    try {
      await navigator.clipboard.writeText(output);
      // Use original console method to avoid potential loops
      globalWindow.consoleCapture.originalMethods.log('FetchDevConsole: Console output copied to clipboard!');
      
      // Show user feedback
      const message = errorsOnly 
        ? `${filteredLogs.length} errors/warnings copied to clipboard!`
        : `${filteredLogs.length} console messages copied to clipboard!`;
      
      if (globalWindow.showConsoleAlert) {
        globalWindow.showConsoleAlert(message);
      } else if (typeof alert !== 'undefined') {
        alert(message);
      }
    } catch (err) {
      globalWindow.consoleCapture.originalMethods.error('FetchDevConsole copy failed:', err);
      if (typeof alert !== 'undefined') {
        alert('Failed to copy console output');
      }
    }
  };

  // Global error handler for JavaScript errors
  window.addEventListener("error", (event) => {
    globalWindow.consoleCapture.hasErrors = true;
    
    const errorDetails = {
      message: event.message,
      filename: event.filename,
      lineno: event.lineno,
      colno: event.colno,
      error: event.error ? event.error.toString() : null,
      stack: event.error ? event.error.stack : null,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href
    };

    // Use original console to avoid loops
    globalWindow.consoleCapture.originalMethods.error('FetchDevConsole - Global JavaScript Error:', errorDetails);
  });

  // Handle unhandled promise rejections
  window.addEventListener("unhandledrejection", function(event) {
    globalWindow.consoleCapture.hasErrors = true;
    // Use original console to avoid loops
    globalWindow.consoleCapture.originalMethods.error('FetchDevConsole - Unhandled promise rejection:', event.reason);
  });
}

// Utility function to test console capture
export function testConsoleCapture(): string {
  const globalWindow = window as any;
  if (globalWindow.testConsoleCapture) {
    return globalWindow.testConsoleCapture();
  }
  throw new Error('FetchDevConsole not initialized. Call initConsoleCapture() first.');
}
