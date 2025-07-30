import { Movie } from "@/infrastructure/interfaces/movie.interface";
import { useRef } from "react";
import { useWindowDimensions, View } from "react-native";
import Carousel, { ICarouselInstance } from "react-native-reanimated-carousel";
import MoviePoster from "./MoviePoster";

interface Props {
  movies: Movie[];
}

const MainSlideShow = (props: Props) => {
  const ref = useRef<ICarouselInstance>(null);
  const width = useWindowDimensions().width;
  const { movies } = props;
  return (
    <View className="h-[250px] w-full mx-auto">
      <Carousel
        ref={ref}
        data={movies}
        renderItem={({ item }) => (
          <MoviePoster id={item.id} poster={item.poster} />
        )}
        width={200} // Adjusting for padding
        height={350}
        style={{
          width: width, // Adjusting for padding
          height: 350,
          justifyContent: "center",
          alignItems: "center",
          padding: 10,
        }}
        mode="parallax"
        modeConfig={{
          parallaxScrollingScale: 0.9,
          parallaxScrollingOffset: 50,
        }}
        loop
      />
    </View>
  );
};

export default MainSlideShow;
