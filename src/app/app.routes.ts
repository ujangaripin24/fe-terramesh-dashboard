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
import { authGuard, guestGuard } from './middleware/auth-guard';

export const routes: Routes = [
    {
        path: 'login',
        title: 'Halaman Login',
        component: LoginPage,
        canActivate: [guestGuard]
    },
    {
        path: 'register',
        title: 'Halaman Register',
        component: RegisterPage
    },
    {
        path: '',
        component: MainLayout,
        children: [
            {
                path: '',
                title: 'Halaman Home',
                component: HomePage
            },
            {
                path: 'about',
                title: 'Halaman About',
                component: AboutPage
            }
        ]
    },
    {
        path: 'dashboard',
        component: DashboardLayout,
        canActivate: [authGuard],
        children: [
            {
                path: '',
                title: 'Halaman Dashboard',
                component: DashboardPage
            },
            {
                path: 'map',
                title: 'Halaman Peta',
                component: MapPage
            },
            {
                path: 'profile',
                title: 'Halaman Profile',
                component: ProfilePage
            }
        ]
    }
];
