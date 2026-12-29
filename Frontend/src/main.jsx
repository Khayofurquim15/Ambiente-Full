import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './pages/App.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router';
import Entrada from './pages/entrada.jsx';

const router = createBrowserRouter([
  {
    path:'/',
    element: <Entrada />,
  },
  {
    path:'/home',
    element: <App />,
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
