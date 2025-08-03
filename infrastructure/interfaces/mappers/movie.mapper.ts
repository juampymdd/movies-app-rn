import { CompleteMovie, Movie } from "../movie.interface";
import { MovieDBMovieResponse } from "../moviedb-movie.response";
import { Result } from "../moviedb-response";

export class MovieMapper {
  static fromTheMovieDBToMovie(movie: Result): Movie {
    return {
      id: movie.id,
      title: movie.title,
      description: movie.overview,
      releaseDate: new Date(movie.release_date),
      backdrop: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`,
      poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      rating: movie.vote_average,
    };
  }

  static fromMovieDBToCompleteMovie(movie: MovieDBMovieResponse): CompleteMovie {
    return {
      id: movie.id,
      title: movie.title,
      description: movie.overview,
      releaseDate: new Date(movie.release_date),
      backdrop: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`,
      poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      rating: movie.vote_average,
      budget: movie.budget,
      duration: movie.runtime,
      originalTitle: movie.original_title,
      genres: movie.genres.map(genre => genre.name),
      productionCompanies: movie.production_companies.map(company => company.name),
    }
  }

  static fromTheMovieDBToMovieList(movies: Result[]): Movie[] {
    return movies.map(this.fromTheMovieDBToMovie);
  }
}
