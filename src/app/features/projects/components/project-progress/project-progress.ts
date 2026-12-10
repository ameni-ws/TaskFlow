import { CurrencyPipe, DatePipe, DecimalPipe, NgStyle, PercentPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Project } from '../../models/project.model';

// Dates, budget and completion of a project: shown on the card and on the detail page.
@Component({
  selector: 'app-project-progress',
  imports: [DatePipe, CurrencyPipe, PercentPipe, DecimalPipe, NgStyle],
  host: { class: 'block' },
  templateUrl: './project-progress.html',
})
export class ProjectProgress {
  project = input.required<Project>();

  doneCount = computed(() => this.project().tasks.filter((t) => t.status === 'Terminé').length);

  // 0..1 ratio; only meaningful when the project has tasks (avoids a division by zero).
  completionRate = computed(() => {
    const total = this.project().tasks.length;
    return total > 0 ? this.doneCount() / total : 0;
  });

  // Budget / number of tasks; only meaningful when the project has tasks.
  averageCost = computed(() => {
    const total = this.project().tasks.length;
    return total > 0 ? this.project().budget / total : 0;
  });

  barColor = computed(() => {
    const percent = this.completionRate() * 100;
    if (percent < 34) {
      return '#ef4444';
    }
    return percent <= 66 ? '#f59e0b' : '#22c55e';
  });
}
