import { Routes } from '@angular/router';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { AdminProjects } from './components/admin-projects/admin-projects';
import { AdminUsers } from './components/admin-users/admin-users';

// Loaded on demand (loadChildren): none of this is in the initial bundle.
export const ADMIN_ROUTES: Routes = [
  { path: '', component: AdminDashboard, title: 'Administration · TaskFlow' },
  { path: 'projects', component: AdminProjects, title: 'Administration · TaskFlow' },
  { path: 'users', component: AdminUsers, title: 'Administration · TaskFlow' },
];
