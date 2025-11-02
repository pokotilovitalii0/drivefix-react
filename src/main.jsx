import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // <-- ОСЬ ЦЕЙ РЯДОК ВІДСУТНІЙ
import { Provider as JotaiProvider } from 'jotai';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter> {/* Тепер React знає, що це таке */}
      <JotaiProvider>
        <App />
      </JotaiProvider>
    </BrowserRouter>
  </React.StrictMode>
);