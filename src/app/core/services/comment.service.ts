import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map } from 'rxjs';
import { ProjectComment } from '../../features/projects/models/comment.model';
import { API_URL, Id, withId } from '../api';
import { failWith } from '../utils/save';

@Injectable({ providedIn: 'root' })
export class CommentService {
  private http = inject(HttpClient);

  getComments(projectId: Id): Observable<ProjectComment[]> {
    return this.http
      .get<ProjectComment[]>(`${API_URL}/comments`)
      .pipe(map((all) => all.map(withId).filter((comment) => comment.projectId === projectId)));
  }

  addComment(comment: Omit<ProjectComment, 'id'>): Observable<ProjectComment> {
    return this.http
      .post<ProjectComment>(`${API_URL}/comments`, comment)
      .pipe(catchError(failWith('Impossible d’ajouter le commentaire.')));
  }
}
