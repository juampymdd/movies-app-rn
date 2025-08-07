import { getMovieCastByIdAction } from "@/core/actions/movie/get-movie-by-id.action";
import { Cast } from "@/infrastructure/interfaces/cast.interface";
import { useQuery } from "@tanstack/react-query";

export const useCast = (movieId: number | string) => {
  const { data, error, isLoading } = useQuery<Cast[], Error>({
    queryKey: ["movieCast", movieId],
    queryFn: () => getMovieCastByIdAction(movieId),
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
  });

  return { cast: data, error, isLoading };
};
