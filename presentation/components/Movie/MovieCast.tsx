import { useCast } from "@/presentation/hooks/useCast";
import React from "react";
import { Text } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import { ActorCard } from "./ActorCard";

interface MovieCastProps {
  movieId: number | string;
}

const MovieCast = ({ movieId }: MovieCastProps) => {
  const { cast, error, isLoading } = useCast(movieId);

  if (isLoading) return <Text>Cargando...</Text>;
  if (error) return <Text>Error al cargar el reparto</Text>;
  if (!cast || cast.length === 0) return <Text>No hay reparto disponible</Text>;
  return (
    <FlatList
      horizontal
      data={cast}
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => <ActorCard key={item.id} actor={item} />}
      keyExtractor={(item, i) => `${item.id}-${i}`}
    />
  );
};

export default MovieCast;
