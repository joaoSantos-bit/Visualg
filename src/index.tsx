import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './Simulalg/css/App.css';

const container = document.querySelector('#root');

if (!container) {
    throw new Error('Root element was not found');
}

const root = createRoot(container);
root.render(
    <StrictMode>
        <App />
    </StrictMode>
);