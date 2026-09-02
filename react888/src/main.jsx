// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'

//  COMMENT / UNCOMMENT whichever topic you are on :

// import App from './topic/1.components/App'
// import App from './topic/2.JSX/App'
// import App from './topic/3.JSX Rules/App'
// import App from './topic/4.Expressions in JSX/App'
// import App from './topic/5.Dynamic Content/App'
// import App from './topic/6.List/App'
// import App from './topic/02.useState_Hooks/App'
import App from './topic/02.useState_Hooks/usestate_challenge/App'



ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)