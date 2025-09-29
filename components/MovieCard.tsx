import { Text, TouchableOpacity, View, Image } from "react-native";
import React from "react";
import { Link } from "expo-router";
import { icons } from "@/constants/icons";

const MovieCard = ({ id, poster_path, vote_average, release_date, title }: Movie) => (
  <View className="flex-1 items-center m-2">
    <Link href={`/movies/${id}`} asChild>
      <TouchableOpacity className="w-28">
        {/* Poster */}
        <Image
          source={{
            uri: poster_path
              ? `https://image.tmdb.org/t/p/w500${poster_path}`
              : "https://via.placeholder.com/600x400/1a1a1a/ffffff.png",
          }}
          className="w-full h-40 rounded-lg"
          resizeMode="cover"
        />

        {/* Title */}
        <Text
          className="text-xs font-semibold text-white mt-2 text-center"
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {title}
        </Text>
        <View className="flex-row items-center justify-start gap-x-1">
            <Image
            className="size-4"
            source={icons.star}
            />
            <Text className="text-xs text-white font-bold uppercase">{Math.round(vote_average/2)}</Text>
        </View>
        <View className="flex-row items-center justify-between">
            <Text className="text-xs text-gray-300">{release_date?.split("-")[0]}</Text>
        </View>

      </TouchableOpacity>
    </Link>
  </View>
);

export default MovieCard;
