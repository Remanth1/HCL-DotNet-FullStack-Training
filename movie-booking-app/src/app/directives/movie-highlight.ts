import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appMovieHighlight]'
})
export class MovieHighlight {

  constructor(private el: ElementRef) {}

  @HostListener('mouseenter')
  onMouseEnter() {
    this.el.nativeElement.style.backgroundColor = '#e8f4ff';
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.el.nativeElement.style.backgroundColor = 'white';
  }
}
