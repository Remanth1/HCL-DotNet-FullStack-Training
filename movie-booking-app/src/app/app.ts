import { Component } from '@angular/core';
import { Header } from './pages/header/header';
import { Movies } from './pages/movies/movies';
import { Footer } from './pages/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Header, Movies, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}