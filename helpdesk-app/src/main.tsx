import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './app/store';
import App from './App';
import './index.css';

// MUI RTL Setup - חשוב מאוד לעברית תקנית
import { createTheme, ThemeProvider } from '@mui/material/styles';
import rtlPlugin from 'stylis-plugin-rtl';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import { prefixer } from 'stylis';

// הגדרת ה-Cache עבור RTL
const cacheRtl = createCache({
  key: 'muirtl',
  stylisPlugins: [prefixer, rtlPlugin],
});

// הגדרת ה-Theme (כאן אפשר לקבוע את הצבע הכחול הראשי שלנו)
const theme = createTheme({
  direction: 'rtl',
  palette: {
    primary: {
      main: '#1a237e', // הכחול הכהה שבחרנו
    },
    secondary: {
      main: '#3949ab',
    },
  },
  typography: {
    fontFamily: '"Heebo", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      {/* ה-CacheProvider דואג שה-CSS של MUI יתהפך לעברית */}
      <CacheProvider value={cacheRtl}>
        {/* ה-ThemeProvider מחיל את הצבעים והפונטים שלנו */}
        <ThemeProvider theme={theme}>
          <App />
        </ThemeProvider>
      </CacheProvider>
    </Provider>
  </StrictMode>
);