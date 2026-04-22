import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Film } from '../model/film.model';
import { AuthService } from '../services/auth.service';
import { FilmService } from '../services/film.service';

@Component({
  selector: 'app-films',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './films.component.html',
  styles: ``
})
export class FilmsComponent implements OnInit {
  films!: Film[];

  constructor(
    private filmService: FilmService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.chargerFilms();
  }

  chargerFilms() {
    this.filmService.listeFilms().subscribe((films) => {
      this.films = films;
    });
  }

  supprimerFilm(film: Film) {
    const conf = confirm('Etes-vous sûr ?');
    if (conf) {
      this.filmService.supprimerFilm(film.idFilm).subscribe(() => this.chargerFilms());
    }
  }
}
