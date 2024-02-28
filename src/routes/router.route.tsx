import { Navigate } from 'react-router-dom';

import { BaseLayout } from 'src/layouts';
import Authentication from 'src/pages/Authentication/Authentication.page';
import Error from 'src/pages/Error/Error.page';
import HomePage from 'src/pages/Home/Home.page';

export const routes = (isLoggedIn: boolean) => [
    {
        path: '',
        element: !isLoggedIn ? <BaseLayout /> : <Navigate to="/app" />,
        children: [
            {
                path: '/',
                element: <Navigate to="login" replace />
            },
            {
                path: 'login',
                element: <Authentication />
            },
        ]
    },
    {
        path: 'app',
        element: isLoggedIn ? <BaseLayout /> : <Navigate to="/login" />,
        children: [
            {
                path: '',
                element: <Navigate to="home" replace />
            },
            {
                path: 'home',
                element: <HomePage />
            }
        ]
    },
    {
        path: '*',
        element: <Error />
    }
];
