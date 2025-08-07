import { CompleteMovie } from "@/infrastructure/interfaces/movie.interface";
import React from "react";
import { Text, View } from "react-native";
import { Formatter } from "../../../config/helpers/formaters";
import MovieCast from "./MovieCast";

interface Props {
  movie: CompleteMovie;
}
const MovieDescription = ({ movie }: Props) => {
  return (
    <View className="mx-5">
      <View className="flex flex-row">
        <Text>{movie.rating}</Text>
        <Text> - {movie.genres.join(", ")}</Text>
      </View>
      <Text className="font-bold text-2xl mt-5">Historia</Text>
      <Text className="font-normal mt-2">{movie.description}</Text>
      <Text className="font-bold text-2xl my-5">
        {Formatter.currency(movie.budget)}
      </Text>
      <MovieCast movieId={movie.id} />
    </View>
  );
};

export default MovieDescription;
