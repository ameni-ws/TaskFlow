import { Component, ChangeDetectionStrategy, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  NavigationStart,
  Router,
  RouterLink,
  RouterOutlet,
  TitleStrategy,
} from '@angular/router';
import { UserService } from './core/services/user.service';
import { Avatar } from './shared/components/avatar/avatar';
import { ConfirmDialog } from './shared/components/confirm-dialog/confirm-dialog';
import { Header } from './shared/components/header/header';
import { Icon } from './shared/components/icon/icon';
import { Logo } from './shared/components/logo/logo';
import { NavLinks } from './shared/components/nav-links/nav-links';
import { RecentProjects } from './shared/components/recent-projects/recent-projects';
import { ToastContainer } from './shared/components/toast-container/toast-container';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    Icon,
    Logo,
    Avatar,
    Header,
    NavLinks,
    RecentProjects,
    ToastContainer,
    ConfirmDialog,
  ],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.css'
})
export class App {
  private users = inject(UserService).users;
  private titleStrategy = inject(TitleStrategy);

  currentUser = computed(() => this.users().find((u) => u.role === 'Chef de projet'));

  navigating = signal(false);
  pageTitle = signal('');

  constructor() {
    const router = inject(Router);
    router.events.pipe(takeUntilDestroyed())
      .subscribe((event) => {
        if (event instanceof NavigationStart) {
          this.navigating.set(true);
        } else if (event instanceof NavigationEnd) {
          this.navigating.set(false);
          // Read from the route: the browser tab title is only updated after this event.
          const title = this.titleStrategy.buildTitle(router.routerState.snapshot) ?? '';
          this.pageTitle.set(title.split(' · ')[0]);
          console.log(`Navigation terminée : ${event.urlAfterRedirects}`);
        } else if (event instanceof NavigationCancel || event instanceof NavigationError) {
          this.navigating.set(false);
        }
      });
  }
}
