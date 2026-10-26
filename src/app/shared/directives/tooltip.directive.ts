import { DOCUMENT } from '@angular/common';
import { Directive, ElementRef, HostListener, OnDestroy, inject, input } from '@angular/core';

// Shows a small bubble under the element on hover. Usage: appTooltip="Some text"
@Directive({
  selector: '[appTooltip]',
})
export class TooltipDirective implements OnDestroy {
  private el = inject<ElementRef<HTMLElement>>(ElementRef);
  private document = inject(DOCUMENT);

  appTooltip = input('');

  private bubble: HTMLElement | null = null;

  @HostListener('mouseenter')
  show(): void {
    const text = this.appTooltip();
    if (!text || this.bubble) {
      return;
    }

    const bubble = this.document.createElement('div');
    bubble.textContent = text;
    bubble.className =
      'pointer-events-none fixed z-[60] rounded-md bg-ink px-2 py-1 text-xs text-white shadow-soft';

    const rect = this.el.nativeElement.getBoundingClientRect();
    bubble.style.left = `${rect.left}px`;
    bubble.style.top = `${rect.bottom + 6}px`;

    this.document.body.appendChild(bubble);
    this.bubble = bubble;
  }

  @HostListener('mouseleave')
  hide(): void {
    this.bubble?.remove();
    this.bubble = null;
  }

  ngOnDestroy(): void {
    this.hide();
  }
}
