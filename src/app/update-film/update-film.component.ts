import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Film } from '../model/film.model';
import { Genre } from '../model/genre.model';
import { FilmService } from '../services/film.service';

@Component({
  selector: 'app-update-film',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-film.component.html',
  styles: ``
})
export class UpdateFilmComponent implements OnInit {
  currentFilm = new Film();
  genres!: Genre[];
  updatedGenreId!: number;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private filmService: FilmService
  ) {}

  ngOnInit(): void {
    this.filmService.listeGenres().subscribe((genres) => {
      this.genres = genres._embedded.genres;
    });

    this.filmService.consulterFilm(this.activatedRoute.snapshot.params['id']).subscribe((film) => {
      this.currentFilm = film;
      this.updatedGenreId = this.currentFilm.genre.idGenre;
    });
  }

  updateFilm() {
    this.currentFilm.genre = this.genres.find((genre) => genre.idGenre == this.updatedGenreId)!;
    this.filmService.updateFilm(this.currentFilm).subscribe(() => {
      this.router.navigate(['films']);
    });
  }
}
