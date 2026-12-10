import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { catchError, of } from 'rxjs';
import { toId } from '../../../core/api';
import { NotificationService } from '../../../core/services/notification.service';
import { ProjectService } from '../../../core/services/project.service';
import { Project } from '../models/project.model';

// Loads the project before ProjectDetails is displayed.
export const projectResolver: ResolveFn<Project> = (route) => {
  const router = inject(Router);
  const notifications = inject(NotificationService);

  return inject(ProjectService)
    .getProjectById(toId(route.paramMap.get('id')!))
    .pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 404) {
          // The URL stays in the address bar, the 404 page is displayed.
          return of(new RedirectCommand(router.parseUrl('/404'), { skipLocationChange: true }));
        }
        notifications.error('Impossible de charger le projet. Vérifiez que l’API est lancée.');
        return of(new RedirectCommand(router.parseUrl('/projects')));
      }),
    );
};
