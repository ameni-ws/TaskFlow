import { Directive, ElementRef, HostListener, inject, input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
})
export class HighlightDirective {
  private el = inject<ElementRef<HTMLElement>>(ElementRef);

  // Hover colour; usage: appHighlight="#e0e7ff" (a default is used when left empty).
  appHighlight = input('');

  private originalColor = '';

  @HostListener('mouseenter')
  onEnter(): void {
    this.originalColor = this.el.nativeElement.style.backgroundColor;
    this.el.nativeElement.style.backgroundColor = this.appHighlight() || '#eef2ff';
  }

  @HostListener('mouseleave')
  onLeave(): void {
    this.el.nativeElement.style.backgroundColor = this.originalColor;
  }
}
