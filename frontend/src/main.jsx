import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles/style.css';
import './styles/home.css';
import './styles/navbar.css';
import './styles/assistant.css';
import './styles/stats.css';
import './styles/wallet.css';
import './styles/AnalyticsPreview.css';
import './styles/Dashboard.css';
import './styles/Hero.css';

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </React.StrictMode>
);
