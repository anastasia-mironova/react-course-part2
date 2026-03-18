import { createBrowserRouter } from 'react-router';
import { App } from '1-app/App';
import { ClickTimerPage } from '2-pages/ClickTimer';
import { DebouncedLoggerPage } from '2-pages/DebouncedLogger';
import { FocusTrackerPage } from '2-pages/FocusTracker';
import { NotFoundPage } from '2-pages/NotFound';
import { PreviousInputPage } from '2-pages/PreviousInput';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                path: 'clickTimer',
                element: <ClickTimerPage />,
            },
            {
                path: 'previousInput',
                element: <PreviousInputPage />,
            },
            {
                path: 'focusTrackerPage',
                element: <FocusTrackerPage />,
            },
            {
                path: 'debouncedLogger',
                element: <DebouncedLoggerPage />,
            },
            {
                path: '*',
                element: <NotFoundPage />,
            },
        ],
    },
]);
