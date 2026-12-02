import{StricrMode}from 'react';
import{createRoot}from 'react-dom/client';
import{Provider}from 'react-redux';
import{BrowserRouter}from 'react-router-dom';
import{HelmetProvider}from 'react-helmet-async';
import{store}from './app/store';
import './index.css';
import App from './App.jsx';
import { StrictMode } from 'react';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <HelmetProvider>
        <BrowserRouter>
        <App></App>
        </BrowserRouter>
      </HelmetProvider>
    </Provider>
  </StrictMode>
);