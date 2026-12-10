import {
  AfterViewInit,
  DestroyRef,
  Directive,
  ElementRef,
  Renderer2,
  inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NgControl, ValidationErrors } from '@angular/forms';

function errorMessage(errors: ValidationErrors): string {
  if (errors['required']) return 'Ce champ est obligatoire.';
  if (errors['blank']) return 'Ce champ ne peut pas contenir uniquement des espaces.';
  if (errors['minlength']) return `${errors['minlength'].requiredLength} caractères minimum.`;
  if (errors['maxlength']) return `${errors['maxlength'].requiredLength} caractères maximum.`;
  if (errors['positive']) return 'La valeur doit être supérieure à 0.';
  if (errors['pastDate']) return 'La date ne peut pas être dans le passé.';
  if (errors['email']) return 'Adresse email invalide.';
  if (errors['emailExists']) return 'Cet email appartient déjà à un membre.';
  return 'Valeur invalide.';
}

let nextId = 0;

// Works with ngModel and formControlName: once the field has been used, it gets a red or green
// border and, when invalid, a message right under it. Usage: <input ... appShowError />
@Directive({
  selector: '[appShowError]',
})
export class ShowErrorDirective implements AfterViewInit {
  private ngControl = inject(NgControl);
  private host: HTMLElement = inject(ElementRef).nativeElement;
  private renderer = inject(Renderer2);
  private destroyRef = inject(DestroyRef);

  private message: HTMLElement = this.renderer.createElement('p');

  ngAfterViewInit(): void {
    this.message.id = `field-error-${nextId++}`;
    this.message.className = 'field-error';
    this.message.setAttribute('aria-live', 'polite');
    this.renderer.insertBefore(this.host.parentNode, this.message, this.host.nextSibling);
    this.renderer.setAttribute(this.host, 'aria-describedby', this.message.id);

    // `events` covers value, validity, touched and reset changes.
    this.ngControl.control?.events
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.render());
    this.render();
  }

  private render(): void {
    const control = this.ngControl.control;
    if (!control) {
      return;
    }
    const used = control.touched || control.dirty;
    const invalid = used && control.invalid;
    const valid = used && control.valid && !!control.value;

    this.host.classList.toggle('is-invalid', invalid);
    this.host.classList.toggle('is-valid', valid);
    this.host.setAttribute('aria-invalid', String(invalid));
    this.message.textContent = invalid
      ? errorMessage(control.errors ?? {})
      : used && control.pending
        ? 'Vérification…'
        : '';
    this.message.classList.toggle('text-muted-ink', !invalid);
  }
}
