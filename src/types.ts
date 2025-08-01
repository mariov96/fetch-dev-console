// Type definitions for fetch-dev-console
export interface ConsoleLog {
  type: string;
  timestamp: string;
  message: string;
}

export interface ConsoleCapture {
  logs: ConsoleLog[];
  originalMethods: Record<string, Function>;
  hasErrors: boolean;
  initialized?: boolean;
}

export interface InitOptions {
  suppressPatterns?: string[];
  maxLogs?: number;
}

export interface ConsoleCaptureWindow extends Window {
  consoleCapture: ConsoleCapture;
  copyAllConsole: (errorsOnly?: boolean) => Promise<void>;
  testConsoleCapture: () => string;
  showConsoleAlert?: (message: string) => void;
}
