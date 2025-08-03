import { movieApi } from "@/core/api/movie-api";
import { MovieMapper } from "@/infrastructure/interfaces/mappers/movie.mapper";
import { CompleteMovie } from "@/infrastructure/interfaces/movie.interface";
import { MovieDBMovieResponse } from "@/infrastructure/interfaces/moviedb-movie.response";



export const getMovieByIdAction = async (id: number | string): Promise<CompleteMovie> => {
    try {
        const { data } = await movieApi.get<MovieDBMovieResponse>(`/${id}`);
        console.log('Pelicula HTTP cargada.')
        return MovieMapper.fromMovieDBToCompleteMovie(data);
    } catch (error) {
        console.error("Error fetching movie by ID:", error);
        throw error;
    }
    }