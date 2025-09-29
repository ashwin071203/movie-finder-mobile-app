import { View, Image, FlatList, ActivityIndicator, Text } from "react-native";
import React, { useEffect, useState } from "react";
import { images } from "@/constants/images";
import MovieCard from "@/components/MovieCard";
import useFetch from "@/services/useFetch";
import { fetchMovies } from "@/services/api";
import { icons } from "@/constants/icons";
import SearchBar from "@/components/SearchBar";
import { updateSearchCount } from "@/services/appwrite";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");


  const {
    data: movies,
    loading,
    error,
    refetch: loadMovies,
    reset,
  } = useFetch(()=> fetchMovies({ query: searchQuery }), false);

  // Debounced search  
  useEffect(() => { 
    const timeoutId = setTimeout(async () => {
      if (searchQuery.trim()) {
         await loadMovies?.();
        if (movies?.length >0 &&movies?.[0]) {
          await updateSearchCount(searchQuery, movies[0]);
        }
      } else {
        reset?.();
      }
    },500)
   
    return () => clearTimeout(timeoutId);
  }, [searchQuery]);
 

  return (
    <View className="flex-1 bg-primary">
      {/* Background */}
      <Image className="absolute" resizeMode="cover" source={images.bg} />

      <FlatList
        data={movies}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <MovieCard {...item} />}
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: "flex-start",
          gap: 16,
          marginBottom: 12,
        }}
        contentContainerStyle={{
          paddingHorizontal: 12,
          paddingBottom: 32,
          paddingTop: 10,
        }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            {/* Logo */}
            <View className="items-center mt-20 mb-6">
              <Image
                source={icons.logo}
                className="w-14 h-12"
                resizeMode="contain"
              />
            </View>

            {/* Search */}
            <View className="my-5 px-4">
              <SearchBar
                placeholder="Search for Movie or TV series"
                value={searchQuery}
                onChangeText={(text: string) => setSearchQuery(text)}
              />
            </View>

            {/* Loading/Error */}
            {loading && (
              <ActivityIndicator
                size="large"
                color="#a591d8ff"
                className="my-3"
              />
            )}
            {error && (
              <Text className="text-red-500 text-center px-5 my-3">
                Error: {error.message}
              </Text>
            )}

            {/* Results Info */}
            {!loading && !error && searchQuery.trim() && movies?.length > 0 && (
              <Text className="text-white text-lg font-semibold mb-3 px-4">
                Showing results for{" "}
                <Text className="text-accent">{searchQuery}</Text>
              </Text>
            )}
          </>
        }
        ListEmptyComponent={
          !loading && !error && searchQuery.trim() ? (
            <Text className="text-white text-center mt-10 px-4">
              No results found for
              <Text className="text-red-500"> {searchQuery}</Text>
            </Text>
          ) : null
        }
      />
    </View>
  );
};

export default Search;
