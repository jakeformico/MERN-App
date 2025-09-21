// import React from 'react'
// import ReactDOM from 'react-dom/client' // For rendering (hydrating) react components
// import { createBrowserRouter, RouterProvider } from 'react-router-dom'
// import { App } from './App.jsx'
// import { routes } from './routes.jsx'

// // Originally named main.jsx

// const router = createBrowserRouter(routes)

// ReactDOM.hydrateRoot(
//   document.getElementById('root'),
//   <React.StrictMode>
//     <App>
//       <RouterProvider router={router} />
//     </App>
//   </React.StrictMode>,
// )

import React from 'react'
import ReactDOM from 'react-dom/client' // For rendering (hydrating) react components
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { App } from './App.jsx'
import { routes } from './routes.jsx'
// Originally named main.jsx

const router = createBrowserRouter(routes)

ReactDOM.hydrateRoot(
  document.getElementById('root'),
  <React.StrictMode>
    <App>
      <RouterProvider router={router} />
    </App>
  </React.StrictMode>,
)
