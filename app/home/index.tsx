import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import MainSlideShow from "@/presentation/components/Movies/MainSlideShow";
import MovieHorizontalList from "@/presentation/components/Movies/MovieHorizontalList";
import { useMovies } from "@/presentation/hooks/useMovies";

const HomeScreen = () => {
  const { nowPlaying, popular, topRated, upcoming } = useMovies();
  const safeArea = useSafeAreaInsets();
  if (nowPlaying.isLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingTop: safeArea.top,
        }}
      >
        <ActivityIndicator size="large" color="purple" />
      </View>
    );
  }

  return (
    <ScrollView>
      <View className="mt-2 pb-10" style={{ paddingTop: safeArea.top }}>
        <Text className="text-3xl font-bold ml-4 mb-2">Now Playing Movies</Text>

        {/* Carrousel de imágenes */}

        <MainSlideShow movies={nowPlaying.data ?? []} />
        {/* Popular */}
        <MovieHorizontalList movies={popular.data ?? []} title="Populares" />
        <MovieHorizontalList movies={popular.data ?? []} title="Populares" />
        <MovieHorizontalList movies={popular.data ?? []} title="Populares" />
        {/* Top Rated */}
        <MovieHorizontalList
          movies={topRated.data ?? []}
          title="Mejor Valoradas"
        />
        {/* Upcoming */}
        <MovieHorizontalList
          movies={upcoming.data ?? []}
          title="Próximamente"
        />
      </View>
    </ScrollView>
  );
};

export default HomeScreen;
