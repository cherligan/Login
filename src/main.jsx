import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx'
import { AuthProvider } from './provider/AuthProvider.jsx';
import { ThemeProvider } from './provider/ThemeProvider.jsx';
import { SettingsProvider } from './provider/SettingsProvider.jsx';

import '@mantine/core/styles.css';

import { MantineProvider } from '@mantine/core';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MantineProvider>
      <AuthProvider>
        <ThemeProvider>
          <SettingsProvider>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </SettingsProvider>
        </ThemeProvider>
      </AuthProvider>
    </MantineProvider>
  </StrictMode>,
)
