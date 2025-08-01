// Main entry point for fetch-dev-console
export { FetchDevConsole } from './FetchDevConsole';
export { initConsoleCapture, testConsoleCapture } from './core';
export type { 
  ConsoleLog, 
  ConsoleCapture as ConsoleCaptureType, 
  InitOptions
} from './types';

// Re-export component props interface
export type { FetchDevConsoleProps } from './FetchDevConsole';
