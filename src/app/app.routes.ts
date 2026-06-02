import { Routes } from '@angular/router';
import { LoginPage } from './pages/auth/LoginPage';
import { FrontPage } from './pages/FrontPage';
import { DashboardLayout } from './layouts/DashboardLayout';
import { ProductPage } from './pages/ProductPage';

export const routes: Routes = [
    {
        path: '',
        component: LoginPage
    },
    {
        path: 'dashboard',
        component: DashboardLayout,
        children: [
            {
                path: 'front-page',
                component: FrontPage
            },
            {
                path: 'product-page',
                component: ProductPage
            }
        ]
    }
];
