import { router } from "expo-router";
import React from "react";
import { Image, Pressable } from "react-native";

interface Props {
  id: number;
  poster: string;
  className?: string;
  smallPoster?: boolean;
}

const MoviePoster = (props: Props) => {
  const { id, poster, className, smallPoster = false } = props;
  return (
    <Pressable
      className={`active:opacity-75 px-2 ${className}`}
      onPress={() => router.push(`/movie/${id}`)}

    >
      <Image
        source={{ uri: poster }}
        className={`shadow-lg rounded-2xl w-full h-full`}
        style={{
          width: smallPoster ? 85 : 150,
          height: smallPoster ? 130 : 250,
        }}
        resizeMode="cover"
      />
    </Pressable>
  );
};

export default MoviePoster;
