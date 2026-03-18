import { createBrowserRouter } from 'react-router';
import { App } from '1-app/App';
import { NewsletterWizardPage } from '2-pages/NewsLetterWizardPage';
import { NotFoundPage } from '2-pages/NotFound';
import { RegistrationFormPage } from '2-pages/RegistrationFormPage';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                path: 'registration',
                element: <RegistrationFormPage />,
            },
            {
                path: 'newsletter_wizard',
                element: <NewsletterWizardPage />,
            },
            {
                path: '*',
                element: <NotFoundPage />,
            },
        ],
    },
]);
