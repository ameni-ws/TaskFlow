import { Component, computed, inject } from '@angular/core';
import { ProjectService } from '../../../core/services/project.service';
import { UserService } from '../../../core/services/user.service';
import { Icon } from '../icon/icon';
import { SummaryTile } from '../summary-tile/summary-tile';

// Welcome banner and key figures, shown above the project and team lists.
@Component({
  selector: 'app-overview',
  imports: [Icon, SummaryTile],
  host: { class: 'block' },
  template: `
    <section
      class="relative mb-7 min-h-32 overflow-hidden rounded-lg border border-primary/10 bg-mist px-6 py-6"
    >
      <p class="mb-2 flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-primary">
        <app-icon name="sparkles" [size]="12" />
        ON AVANCE, ENSEMBLE
      </p>
      <h2 class="mb-1 max-w-[60%] text-xl font-extrabold sm:max-w-none">
        Petites tâches, grandes réussites.
      </h2>
      <p class="max-w-[60%] text-sm text-muted-ink sm:max-w-none">
        Déjà {{ doneCount() }} tâches terminées. Votre équipe est sur sa lancée !
      </p>
      <img
        src="mascot.png"
        alt="Mascotte TaskFlow"
        class="absolute -top-1 right-2 size-28 rotate-6 object-contain sm:right-10 sm:size-36"
      />
    </section>

    <div class="mb-7 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      <app-summary-tile icon="folder" [value]="projects().length" label="Projets au total" tone="mist" />
      <app-summary-tile icon="clock" [value]="inProgressCount()" label="Tâches en cours" tone="sun" />
      <app-summary-tile icon="check-check" [value]="doneCount()" label="Tâches terminées" tone="mint" />
      <app-summary-tile icon="users" [value]="users().length" label="Membres de l’équipe" tone="blush" />
    </div>
  `,
})
export class Overview {
  projects = inject(ProjectService).projects;
  users = inject(UserService).users;

  private tasks = computed(() => this.projects().flatMap((p) => p.tasks));
  doneCount = computed(() => this.tasks().filter((t) => t.status === 'Terminé').length);
  inProgressCount = computed(() => this.tasks().filter((t) => t.status === 'En cours').length);
}
