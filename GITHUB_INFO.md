# GitHub Repository Description

## Short Description (for GitHub repo description field):
```
🔍 A sleek React component for capturing and copying console output with an elegant hover-to-expand UI. Perfect for debugging, error reporting, and streamlined development workflows.
```

## Topics/Tags (for GitHub repo topics):
```
react, console, debugging, developer-tools, typescript, material-ui, clipboard, error-logging, ui-component, fetch-console, dev-tools, javascript, frontend, npm-package
```

## Repository Details:

**Name:** `fetch-dev-console`
**Owner:** `mariov96`
**Full URL:** `https://github.com/mariov96/fetch-dev-console`

## Key Selling Points:

- 🎯 **Smart Console Interception** - Automatically captures all console types
- 🎨 **Elegant Hover UI** - Minimalist button that expands on hover
- 📋 **One-Click Copy** - Copy console output with rich context
- 🔧 **Zero Config** - Works out of the box with sensible defaults
- 🏷️ **Visual Indicators** - Badge showing error counts with color coding
- ⚡ **Lightweight** - Minimal bundle impact
- 🎭 **Framework Agnostic Core** - Console capture works anywhere

## NPM Package Name:
`fetch-dev-console`

## Installation:
```bash
npm install fetch-dev-console
```

## Quick Usage:
```jsx
import { FetchDevConsole, initConsoleCapture } from 'fetch-dev-console';

initConsoleCapture();

function App() {
  return (
    <div>
      <h1>My App</h1>
      <FetchDevConsole />
    </div>
  );
}
```
