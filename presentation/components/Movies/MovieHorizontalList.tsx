import { Movie } from "@/infrastructure/interfaces/movie.interface";
import { FlatList, Text, View } from "react-native";
import MoviePoster from "./MoviePoster";
interface Props {
  movies: Movie[];
  title?: string;
}
const MovieHorizontalList = ({ movies, title }: Props) => {
  return (
    <View>
      <Text className="text-2xl px-4">{title}</Text>
      <FlatList
        horizontal
        data={movies}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <MoviePoster id={item.id} poster={item.poster} smallPoster />
        )}
      />
    </View>
  );
};

export default MovieHorizontalList;
