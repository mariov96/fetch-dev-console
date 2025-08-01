# FetchDevConsole

[![npm version](https://badge.fury.io/js/fetch-dev-console.svg)](https://badge.fury.io/js/fetch-dev-console)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A sleek, lightweight React component that captures and displays console output with an elegant hover-to-expand UI. Perfect for debugging, error reporting, and streamlined development workflows.

## ✨ Features

- 🎯 **Smart Console Interception**: Automatically captures all console output (log, error, warn, info, debug)
- 🔍 **Intelligent Filtering**: Built-in suppression for common third-party library warnings
- 📋 **One-Click Copy**: Copy console output to clipboard with rich context information
- 🎨 **Elegant UI**: Minimalist floating button that expands on hover
- 🏷️ **Visual Indicators**: Badge showing error/warning counts with color coding
- ⚡ **Zero Configuration**: Works out of the box with sensible defaults
- 🔧 **Highly Customizable**: Position, theme, size, and suppression patterns
- 📦 **Lightweight**: Minimal bundle size impact
- 🎭 **Framework Agnostic Core**: Console capture works anywhere, React UI optional

## 🚀 Quick Start

```bash
npm install fetch-dev-console
```

```jsx
import React from 'react';
import { FetchDevConsole, initConsoleCapture } from 'fetch-dev-console';

// Initialize console capture (call once in your app)
initConsoleCapture();

function App() {
  return (
    <div>
      <h1>My App</h1>
      {/* Add the floating console capture button */}
      <FetchDevConsole />
    </div>
  );
}

export default App;
```

## 🎨 Demo

![FetchDevConsole Demo](https://github.com/mariov96/fetch-dev-console/raw/main/demo.gif)

*Hover to expand, click to copy, dropdown for filtering options*

## 📖 API Reference

### `initConsoleCapture(options?)`

Initialize the console capture system. Call this once in your application root.

**Options:**
- `suppressPatterns?: string[]` - Array of patterns to suppress from console
- `maxLogs?: number` - Maximum logs to keep in memory (default: 1000)

```jsx
initConsoleCapture({
  suppressPatterns: [
    'react-beautiful-dnd',
    'Support for defaultProps will be removed',
    'Your custom warning pattern'
  ],
  maxLogs: 500
});
```

### `<FetchDevConsole />` Component

**Props:**
- `position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'` - Button position
- `theme?: 'light' | 'dark' | 'auto'` - Color theme
- `size?: 'small' | 'medium' | 'large'` - Button size

```jsx
<FetchDevConsole 
  position="top-right"
  theme="dark"
  size="large"
/>
```

### `testConsoleCapture()`

Generate test console messages for testing the capture system.

```jsx
import { testConsoleCapture } from 'fetch-dev-console';

const handleTest = () => {
  testConsoleCapture();
};
```

## 💡 Use Cases

- **🐛 Bug Reports**: Easily copy console output to include in bug reports
- **👨‍💻 Development**: Quick access to console messages without opening DevTools
- **🎓 Education**: Teaching and demonstrating console behavior
- **🔧 Support**: Help users provide console output for troubleshooting
- **📊 Monitoring**: Track console activity in production (with careful consideration)

## 🎯 Advanced Usage

### Custom Styling & Positioning

```jsx
// Top-left dark theme, large size
<FetchDevConsole 
  position="top-left"
  theme="dark"
  size="large"
/>
```

### Framework-Agnostic Usage

```javascript
// Use console capture without React
import { initConsoleCapture } from 'fetch-dev-console';

initConsoleCapture({
  suppressPatterns: ['unwanted-warning'],
  maxLogs: 200
});

// Access captured logs
console.log(window.consoleCapture.logs);

// Copy programmatically
await window.copyAllConsole(true); // errors only
```

## 🛠️ Development

```bash
# Clone the repository
git clone https://github.com/mariov96/fetch-dev-console.git
cd fetch-dev-console

# Install dependencies
npm install

# Start development mode
npm run dev

# Build for production
npm run build
```

## 📄 License

MIT © [Mario Vaccari](https://github.com/mariov96)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/mariov96/fetch-dev-console/issues).

## ⭐ Show your support

Give a ⭐️ if this project helped you!

---

**Made with ❤️ by [Mario Vaccari](https://github.com/mariov96)**
