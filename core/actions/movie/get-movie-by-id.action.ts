import { movieApi } from "@/core/api/movie-api";
import { Cast } from "@/infrastructure/interfaces/cast.interface";
import { MovieDBCastResponse } from "@/infrastructure/interfaces/credits.response.interface";
import { CastMapper } from "@/infrastructure/interfaces/mappers/cast.mapper";
import { MovieMapper } from "@/infrastructure/interfaces/mappers/movie.mapper";
import { CompleteMovie } from "@/infrastructure/interfaces/movie.interface";
import { MovieDBMovieResponse } from "@/infrastructure/interfaces/moviedb-movie.response";

export const getMovieByIdAction = async (
  id: number | string
): Promise<CompleteMovie> => {
  try {
    const { data } = await movieApi.get<MovieDBMovieResponse>(`/${id}`);

    console.log("Pelicula HTTP cargada. " + id);
    return MovieMapper.fromMovieDBToCompleteMovie(data);
  } catch (error) {
    console.error("Error fetching movie by ID:", error);
    throw error;
  }
};

export const getMovieCastByIdAction = async (
  id: number | string
): Promise<Cast[]> => {
  try {
    const { data } = await movieApi.get<MovieDBCastResponse>(`/${id}/credits`);
    console.log("Reparto HTTP cargado.");
    return data.cast.map(CastMapper.fromMovieDBCastToEntity);
  } catch (error) {
    console.error("Error fetching movie credits by ID:", error);
    throw error;
  }
};
