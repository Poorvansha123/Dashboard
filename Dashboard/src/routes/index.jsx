import { lazy } from 'react';

export const Dashboard = lazy(() => import('../pages/Dashboard'));
export const Users = lazy(() => import('../pages/Users'));
export const Fallback = lazy(() => import('../pages/Fallback'));
