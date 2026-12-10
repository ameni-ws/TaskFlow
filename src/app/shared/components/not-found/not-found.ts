import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <div class="card mx-auto max-w-md text-center">
      <img src="mascot.png" alt="" class="mx-auto size-32 rotate-12 object-contain" />
      <p class="mt-3 text-5xl font-black text-primary">404</p>
      <h1 class="mt-2 text-xl font-extrabold">Cette page s’est égarée.</h1>
      <p class="mt-1 text-sm text-muted-ink">
        Même notre mascotte l’a cherchée partout, sans succès.
      </p>
      <a routerLink="/projects" class="btn btn-primary mt-5">Retour aux projets</a>
    </div>
  `,
})
export class NotFound {}
