import { createBrowserRouter } from 'react-router';
import { App } from '1-app/App';
import { NotFoundPage } from '2-pages/NotFound';
import { RHFPage } from '2-pages/RHF';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                path: 'rhf',
                element: <RHFPage />,
            },

            {
                path: '*',
                element: <NotFoundPage />,
            },
        ],
    },
]);
