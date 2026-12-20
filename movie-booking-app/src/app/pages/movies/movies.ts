import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Movie } from '../../model/movie.model';
import { MovieCard } from '../movie-card/movie-card';

@Component({
  selector: 'app-movies',
  imports: [NgFor, NgIf, FormsModule, MovieCard],
  templateUrl: './movies.html',
  styleUrl: './movies.css'
})
export class Movies {

  selectedLanguage = 'All';
  selectedStatus = 'All';

  languages = ['All', 'Telugu', 'Hindi', 'English', 'Tamil'];

  movies: Movie[] = [
    {
      id: 1, name: 'Pushpa 2',
      poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3NxFClhU4LzlkEDVKeeRXJBKTi6M7q2XDDNpYGXneT6HgPT0Mu23wrL9MpbxXBVANThMmxoj42RktC4HQ70YJr0KYM8Tz_TP6HnCnvPU&s=10',
      language: 'Telugu', genre: 'Action Drama',
      description: 'An action-packed continuation of Pushpa Raj and his journey in the red sandalwood world.',
      releaseDate: new Date('2024-12-05'), duration: 200,
      ticketPrice: 300, discount: 20, rating: 8.8, availableSeats: 50,
      status: 'Now Showing', showTimings: ['10:00 AM', '2:00 PM', '6:00 PM']
    },
    {
      id: 2, name: 'Kalki 2898 AD',
      poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyWDBewxU2XODXz6p6vSZvH3kwYqav3QscGRazOYDxxuPPHvXlh_MpQWQnFCnssyEgKdoc6FS_HnPs3ZxSKmTbtH7BdDaXuezCFHmBOKWY&s=10',
      language: 'Telugu', genre: 'Sci-Fi Action',
      description: 'A futuristic story inspired by Indian mythology and a mysterious prophecy.',
      releaseDate: new Date('2024-06-27'), duration: 181,
      ticketPrice: 250, discount: 10, rating: 8.5, availableSeats: 30,
      status: 'Now Showing', showTimings: ['11:00 AM', '3:00 PM', '7:00 PM']
    },
    {
      id: 3, name: 'Salaar',
      poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsI0hz4euokclhKyuZHffqTih5KLgY2bG9Tv_3qz0XGdGB3qAB6ylhyz_R9Tdnjcw0yPQzW0Yh3njfRekSa4tqd-o721aGXJGXrzM_b70&s=10',
      language: 'Telugu', genre: 'Action Thriller',
      description: 'A powerful friendship and a story of loyalty, power and conflict.',
      releaseDate: new Date('2023-12-22'), duration: 175,
      ticketPrice: 280, discount: 15, rating: 7.8, availableSeats: 0,
      status: 'Housefull', showTimings: ['9:00 AM', '1:00 PM', '5:00 PM']
    },
    {
      id: 4, name: 'Dangal',
      poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmYhze9duDk-rr-qssdLvMQANbwXW0tPnUTmNmN9fCh2GlWj1LHHZ3e7E6ltQ3KHIEj4jrSKSTQEUgk17HUlhq2dgAHPSp_nP4mN2FCVMGwA&s=10',
      language: 'Hindi', genre: 'Sports Drama',
      description: 'An inspiring story about a father training his daughters to become wrestling champions.',
      releaseDate: new Date('2016-12-23'), duration: 161,
      ticketPrice: 200, discount: 10, rating: 8.3, availableSeats: 45,
      status: 'Now Showing', showTimings: ['10:30 AM', '2:30 PM', '6:30 PM']
    },
    {
      id: 5, name: 'Interstellar',
      poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
      language: 'English', genre: 'Science Fiction',
      description: 'A group of explorers travels through a wormhole in search of a new home for humanity.',
      releaseDate: new Date('2014-11-07'), duration: 169,
      ticketPrice: 350, discount: 25, rating: 8.7, availableSeats: 60,
      status: 'Now Showing', showTimings: ['9:00 AM', '1:00 PM', '5:00 PM']
    },
    {
      id: 6, name: 'Vikram',
      poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB7a-AucqUyklojl2PN54Vevcpi0mdvRktjF69TmS0WlJsglFVfN6p22PoCTS-rLN-Fb3100nPbu6n8LLHda6FsAceijinvadrTbYsNg&s=10',
      language: 'Tamil', genre: 'Action Thriller',
      description: 'A special investigation team uncovers a dangerous criminal network.',
      releaseDate: new Date('2022-06-03'), duration: 174,
      ticketPrice: 220, discount: 10, rating: 8.2, availableSeats: 25,
      status: 'Now Showing', showTimings: ['10:00 AM', '2:00 PM', '6:00 PM']
    },
    {
      id: 7, name: 'Devara',
      poster: 'https://image.tmdb.org/t/p/w500/A9ENz6d4lC3UYOX8Z1gJwDEo1sM.jpg',
      language: 'Telugu', genre: 'Action Drama',
      description: 'A coastal village faces a dangerous conflict involving courage and power.',
      releaseDate: new Date('2027-01-15'), duration: 165,
      ticketPrice: 300, discount: 0, rating: 8.0, availableSeats: 100,
      status: 'Coming Soon', showTimings: ['10:00 AM', '2:00 PM', '6:00 PM']
    },
    {
      id: 8, name: 'Avatar 3',
      poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvcGVInsAJ52bVOk6q5l6GllOQaIKRzh1-jtxz6EN-F_2OaCoOj5IdpIdo18ViZgInW71bmuMkZIcqvs_5Ao-ecDtgPi70bGEeedaVmORJ2w&s=10',
      language: 'English', genre: 'Adventure Fantasy',
      description: 'A new adventure unfolds on Pandora as its inhabitants face new challenges.',
      releaseDate: new Date('2027-01-20'), duration: 190,
      ticketPrice: 400, discount: 5, rating: 4.5, availableSeats: 100,
      status: 'Coming Soon', showTimings: ['11:00 AM', '3:00 PM', '7:00 PM']
    }
  ];

  get filteredMovies(): Movie[] {
    return this.movies.filter(movie => {
      const languageMatch =
        this.selectedLanguage === 'All' ||
        movie.language === this.selectedLanguage;

      const statusMatch =
        this.selectedStatus === 'All' ||
        movie.status === this.selectedStatus;

      return languageMatch && statusMatch;
    });
  }

  bookMovie(id: number) {
    const movie = this.movies.find(m => m.id === id);

    if (movie && movie.availableSeats > 0 && movie.status === 'Now Showing') {
      movie.availableSeats--;

      if (movie.availableSeats === 0) {
        movie.status = 'Housefull';
      }

      alert('Ticket booked successfully!');
    }
  }

  debugMovie(movie: Movie) {
    console.log('Selected Movie:', JSON.stringify(movie, null, 2));
  }
}