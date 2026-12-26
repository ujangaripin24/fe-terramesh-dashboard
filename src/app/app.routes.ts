import { Routes } from '@angular/router';
import { HomePage } from './pages/home-page/home-page';
import { AboutPage } from './pages/about-page/about-page';
import { MainLayout } from './layout/main-layout/main-layout';
import { DashboardPage } from './pages/dashboard-page/dashboard-page';
import { DashboardLayout } from './layout/dashboard-layout/dashboard-layout';
import { MapPage } from './pages/dashboard-page/map-page/map-page';
import { ProfilePage } from './pages/dashboard-page/profile-page/profile-page';
import { LoginPage } from './pages/login-page/login-page';
import { RegisterPage } from './pages/register-page/register-page';

export const routes: Routes = [
    {
        path: 'login',
        component: LoginPage
    },
    {
        path: 'register',
        component: RegisterPage
    },
    {
        path: '',
        component: MainLayout,
        children: [
            {
                path: '',
                component: HomePage
            },
            {
                path: 'about',
                component: AboutPage
            }
        ]
    },
    {
        path: 'dashboard',
        component: DashboardLayout,
        children: [
            {
                path: '',
                component: DashboardPage
            },
            {
                path: 'map',
                component: MapPage
            },
            {
                path: 'profile',
                component: ProfilePage
            }
        ]
    }
];
