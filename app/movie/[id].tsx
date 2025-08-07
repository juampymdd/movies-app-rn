import MovieDescription from "@/presentation/components/Movie/MovieDescription";
import MovieHeader from "@/presentation/components/Movie/MovieHeader";
import useMovie from "@/presentation/hooks/useMovie";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";

const MovieDetailScreen = () => {
  // get param id
  const { id } = useLocalSearchParams();
  const { movieQuery } = useMovie(Number(id));
  if (movieQuery.isLoading || !movieQuery.data) {
    return (
      <View className="flex flex-1 justify-center items-center">
        <Text className="mb-4">Espere por favor</Text>
        <ActivityIndicator color="purple" size="large" />
      </View>
    );
  }
  if (movieQuery.isError) {
    return (
      <View>
        <Text>Error loading movie</Text>
      </View>
    );
  }
  return (
    <ScrollView className="flex-1">
      <MovieHeader
        originalTitle={movieQuery.data.originalTitle}
        poster={movieQuery.data.poster}
        title={movieQuery.data.title}
      />

      <MovieDescription movie={movieQuery.data} />
    </ScrollView>
  );
};

export default MovieDetailScreen;
