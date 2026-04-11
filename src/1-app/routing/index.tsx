import { createBrowserRouter } from 'react-router';
import { App } from '../App';
import { ProtectedRoute } from './ProtectedRoute';
import { LoginPage } from '2-pages/login';
import { ProfilePage } from '2-pages/profile';
import { PublicPage } from '2-pages/public';
import { React19Page } from '2-pages/react19Page';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                element: <ProtectedRoute />,
                children: [
                    {
                        path: '/profile',
                        element: <ProfilePage />,
                    },
                ],
            },
            {
                path: 'login',
                element: <LoginPage />,
            },
            {
                path: 'public',
                element: <PublicPage />,
            },
            {
                path: 'react19',
                element: <React19Page />,
            },
            {
                path: '*',
                element: <div>Not found page</div>,
            },
        ],
    },
]);
