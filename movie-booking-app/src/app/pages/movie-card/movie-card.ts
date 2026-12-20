import { Component, Input, Output, EventEmitter } from '@angular/core';
import {
  NgClass, NgStyle, NgSwitch, NgSwitchCase, NgIf,
  UpperCasePipe, LowerCasePipe, TitleCasePipe, SlicePipe,
  DatePipe, DecimalPipe, CurrencyPipe, PercentPipe
} from '@angular/common';
import { Movie } from '../../model/movie.model';
import { DiscountPipe } from '../../pipes/discount/discount-pipe';
import { MovieDurationPipe } from '../../pipes/movie-duration/movie-duration-pipe';

@Component({
  selector: 'app-movie-card',
  imports: [
    NgClass, NgStyle, NgSwitch, NgSwitchCase, NgIf,
    UpperCasePipe, LowerCasePipe, TitleCasePipe, SlicePipe,
    DatePipe, DecimalPipe, CurrencyPipe, PercentPipe,
    DiscountPipe, MovieDurationPipe
  ],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css'
})
export class MovieCard {

  @Input() movie!: Movie;

  @Output() bookTicket = new EventEmitter<number>();

  getStatusClass(): string {
    switch (this.movie.status) {
      case 'Now Showing':
        return 'bg-success';
      case 'Coming Soon':
        return 'bg-warning text-dark';
      case 'Housefull':
        return 'bg-danger';
      default:
        return 'bg-secondary';
    }
  }

  getRatingColor(): string {
    if (this.movie.rating >= 8) {
      return 'green';
    } else if (this.movie.rating >= 5) {
      return 'orange';
    }
    return 'red';
  }

  getPriceColor(): string {
    return this.movie.discount > 0 ? 'green' : 'black';
  }

  bookNow() {
    this.bookTicket.emit(this.movie.id);
  }
}