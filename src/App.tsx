import '@/styles/global.scss';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Root from '@/Root';
import { ROUTES } from '@/constants/routes';
import { Home, NotFound } from './pages';

const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <Root />,
    children: [
      { index: true, element: <Home /> },
      { path: ROUTES.NOT_FOUND, element: <NotFound /> },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
