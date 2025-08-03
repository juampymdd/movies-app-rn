import { Movie } from "@/infrastructure/interfaces/movie.interface";
import { useEffect, useRef } from "react";
import { FlatList, NativeScrollEvent, NativeSyntheticEvent, Text, View } from "react-native";
import MoviePoster from "./MoviePoster";
interface Props {
  movies: Movie[];
  title?: string;

  loadNextPage?: () => void; // Function to load next page of movies
}
const MovieHorizontalList = ({ movies, title, loadNextPage }: Props) => {

    useEffect(() => {
    setTimeout(() => {
      isLoading.current = false;
    }, 200);
  }, [movies]);

  const isLoading = useRef(false);
  const onScroll = (e:NativeSyntheticEvent<NativeScrollEvent>) => {
    if(isLoading.current) return;

    const {contentOffset, layoutMeasurement, contentSize} = e.nativeEvent;

    const isEndReached = (contentOffset.x + layoutMeasurement.width+ 600)>= contentSize.width;
    if(!isEndReached) return;
    isLoading.current = true;

    // TODO: Cargar siguientes peliculas
    console.log('Cargar siguientes peliculas')
    loadNextPage && loadNextPage();
  }



  return (
    <View>
      <Text className="text-2xl px-4">{title}</Text>
      <FlatList
        horizontal
        data={movies}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item}) => (
          <MoviePoster id={item.id} poster={item.poster} smallPoster />
        )}
        onScroll={onScroll}
        keyExtractor={(item, i) => `${item.id}-${i}`}
      />
    </View>
  );
};

export default MovieHorizontalList;
