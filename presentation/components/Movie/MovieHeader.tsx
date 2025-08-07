import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  Image,
  Pressable,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

interface Props {
  poster: string;
  originalTitle: string;
  title: string;
}

const MovieHeader = ({ poster, originalTitle, title }: Props) => {
  const { height } = useWindowDimensions();
  return (
    <View style={{ position: "relative" }}>
      {/* Imagen principal */}
      <View style={{ height: height * 0.7 }}>
        <Image
          source={{ uri: poster }}
          style={{ width: "100%", height: "100%" }}
          resizeMode="cover"
        />
        {/* Gradiente sobre la imagen */}
        <LinearGradient
          colors={["rgba(0,0,0,0.5)", "transparent"]}
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "100%",
            height: "100%",
            zIndex: 2,
          }}
        />
        {/* Botón de regreso sobre la imagen y gradiente */}
        <View
          style={{
            position: "absolute",
            zIndex: 3,
            elevation: 9,
            top: 35,
            left: 10,
          }}
        >
          <Pressable
            onPress={() => {
              router.dismiss();
            }}
          >
            <Ionicons
              name="arrow-back"
              size={30}
              color="white"
              style={{ textShadowColor: "#000", textShadowRadius: 6 }}
            />
          </Pressable>
        </View>
      </View>
      {/* Info de la película */}
      <View
        className="shadow-xl shadow-black/20 bg-white p-4 rounded-b-[25px]"
        style={{ marginTop: -25, zIndex: 4 }}
      >
        <Text className="text-2xl font-bold">{title}</Text>
        <Text className="text-lg text-gray-500">{originalTitle}</Text>
      </View>
    </View>
  );
};

export default MovieHeader;
