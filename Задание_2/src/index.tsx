import React from 'react';
import ReactDOM from 'react-dom/client';
import '@consta/uikit/styles.css';
import { Theme } from '@consta/uikit/Theme';
import { presetGpnDefault } from '@consta/uikit/Theme/presets';
import App from './App';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <Theme preset={presetGpnDefault}>
      <App />
    </Theme>
  </React.StrictMode>
);
