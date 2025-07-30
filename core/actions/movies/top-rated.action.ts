import { movieApi } from "@/core/api/movie-api";
import { MovieMapper } from "@/infrastructure/interfaces/mappers/movie.mapper";
import { Movie } from "@/infrastructure/interfaces/movie.interface";
import { MovieDBMoviesResponse } from "@/infrastructure/interfaces/moviedb-response";

export const topRatedMoviesAction = async (): Promise<Movie[]> => {
  try {
    const { data } = await movieApi.get<MovieDBMoviesResponse>("/top_rated");

    return MovieMapper.fromTheMovieDBToMovieList(data.results);
  } catch (error) {
    console.error("Error fetching top rated movies:", error);
    throw error;
  }
};
