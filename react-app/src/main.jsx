import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import MenuList from './menulist.jsx';
import Login from './login.jsx';
import Content from './contentpage.jsx';
import Home from './home.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const router = createBrowserRouter([
  {
    path: '/menus',
    element: <MenuList />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/details/:category/:id',
    element: <Content />,
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);