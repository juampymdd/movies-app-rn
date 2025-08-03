import { nowPlayingAction } from "@/core/actions/movies/now-playing.action";
import { popularMoviesAction } from "@/core/actions/movies/popular.action";
import { topRatedMoviesAction } from "@/core/actions/movies/top-rated.action";
import { upcomingMoviesAction } from "@/core/actions/movies/upcoming.action";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

export const useMovies = () => {
  // Queries

  const nowPlayingQuery = useQuery({
    queryKey: ["movies", "now-playing"],
    queryFn: () => nowPlayingAction(),
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
  });

  const popularMoviesQuery = useQuery({
    queryKey: ["movies", "popular"],
    queryFn: () => popularMoviesAction(),
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
  });

  const topRatedMoviesQuery = useInfiniteQuery({
    queryKey: ["movies", "top-rated"],
    initialPageParam: 1,
    queryFn: ({ pageParam = 1 }) => topRatedMoviesAction({ page: pageParam }),
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
    getNextPageParam: (_, pages) => {
      const lastPage = pages[pages.length - 1];
      const nextPage = lastPage.length + 1;
      return lastPage.length > 0 ? nextPage : undefined;
    },
  });

  const upcomingMoviesQuery = useQuery({
    queryKey: ["movies", "upcoming"],
    queryFn: () => upcomingMoviesAction(),
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
  });

  return {
    nowPlaying: nowPlayingQuery,
    popular: popularMoviesQuery,
    topRated: topRatedMoviesQuery,
    upcoming: upcomingMoviesQuery,
  };
};
