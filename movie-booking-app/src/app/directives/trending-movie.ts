import { Directive, ElementRef, Input, OnChanges } from '@angular/core';

@Directive({
  selector: '[appTrendingMovie]'
})
export class TrendingMovie implements OnChanges {

  @Input() appTrendingMovie = 0;

  constructor(private el: ElementRef) {}

  ngOnChanges() {
    if (this.appTrendingMovie >= 8.5) {
      this.el.nativeElement.style.border = '3px solid orange';
    } else {
      this.el.nativeElement.style.border = '1px solid #dee2e6';
    }
  }
}