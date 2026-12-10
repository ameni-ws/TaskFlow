import { Routes } from '@angular/router';

import { adminGuard } from './core/guards/admin.guard';
import { unsavedChangesGuard } from './core/guards/unsaved-changes.guard';
import { FavoritesPage } from './features/favorites/components/favorites-page/favorites-page';
import { ProjectCreate } from './features/projects/components/project-create/project-create';
import { ProjectDetails } from './features/projects/components/project-details/project-details';
import { ProjectEdit } from './features/projects/components/project-edit/project-edit';
import { ProjectList } from './features/projects/components/project-list/project-list';
import { TaskCreate } from './features/projects/components/task-create/task-create';
import { TaskEdit } from './features/projects/components/task-edit/task-edit';
import { projectResolver } from './features/projects/resolvers/project.resolver';
import { UserDetails } from './features/users/components/user-details/user-details';
import { UserList } from './features/users/components/user-list/user-list';
import { NotFound } from './shared/components/not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'projects', pathMatch: 'full' },
  { path: 'projects', component: ProjectList, title: 'Mes projets · TaskFlow' },
  // Before projects/:id, otherwise "new" would be read as an id.
  {
    path: 'projects/new',
    component: ProjectCreate,
    canDeactivate: [unsavedChangesGuard],
    title: 'Nouveau projet · TaskFlow',
  },
  {
    path: 'projects/:id/edit',
    component: ProjectEdit,
    canDeactivate: [unsavedChangesGuard],
    title: 'Modifier le projet · TaskFlow',
  },
  {
    path: 'projects/:id',
    component: ProjectDetails,
    resolve: { project: projectResolver },
    // Reloads the project when coming back from a task form.
    runGuardsAndResolvers: 'always',
    title: 'Détail du projet · TaskFlow',
    children: [
      { path: 'tasks/new', component: TaskCreate },
      { path: 'tasks/:taskId/edit', component: TaskEdit },
    ],
  },
  { path: 'users', component: UserList, title: 'Mon équipe · TaskFlow' },
  { path: 'users/:id', component: UserDetails, title: 'Profil · TaskFlow' },
  { path: 'favorites', component: FavoritesPage, title: 'Mes favoris · TaskFlow' },
  {
    path: 'admin',
    canActivate: [adminGuard],
    loadChildren: () => import('./features/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
  },
  // Must stay last: it matches everything.
  { path: '**', component: NotFound, title: 'Page introuvable · TaskFlow' },
];
