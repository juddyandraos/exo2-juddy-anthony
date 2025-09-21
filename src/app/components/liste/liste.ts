import {Component, inject} from '@angular/core';
import { FilmService } from '../../services/film-service';
import { Film } from '../../interfaces/film';

@Component({
  selector: 'app-liste',
  imports: [
  ],
  templateUrl: './liste.html',
  styleUrl: './liste.css'
})
export class Liste {
  private filmService = inject(FilmService);
  public films = this.filmService.getFilms();
  public selectedFilm : Film | undefined;

  public selectFilm(index: number){
    this.selectedFilm=this.films[index];
  }
}
