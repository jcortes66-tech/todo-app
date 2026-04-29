import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
// index.js file that renders the App component to the root element in the HTML file
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);