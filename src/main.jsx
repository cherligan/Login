import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx'
import { AuthProvider } from './provider/AuthProvider.jsx';
import { SettingsProvider } from './provider/SettingsProvider.jsx';

import { MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css'
import { theme } from './theme/Theme.js';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SettingsProvider>
      <MantineProvider theme={theme}>
        <AuthProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </AuthProvider>
      </MantineProvider>
    </SettingsProvider>
  </StrictMode>,
)
