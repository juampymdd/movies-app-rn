import { movieApi } from "@/core/api/movie-api";
import { MovieMapper } from "@/infrastructure/interfaces/mappers/movie.mapper";
import { Movie } from "@/infrastructure/interfaces/movie.interface";
import { MovieDBMoviesResponse } from "@/infrastructure/interfaces/moviedb-response";

interface Options {
  page?: number;
  limit?: number;
}

export const topRatedMoviesAction = async ({ page=1, limit=10 }: Options): Promise<Movie[]> => {
  try {
    const { data } = await movieApi.get<MovieDBMoviesResponse>("/top_rated", {
      params: {
        page,
        limit
      }
    });

    return MovieMapper.fromTheMovieDBToMovieList(data.results);
  } catch (error) {
    console.error("Error fetching top rated movies:", error);
    throw error;
  }
};
