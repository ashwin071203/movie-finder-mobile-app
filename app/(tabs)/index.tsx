import { images } from "@/constants/images";
import { icons } from "@/constants/icons";
import {
  Text,
  View,
  Image,
  ActivityIndicator,
  FlatList,
  TouchableOpacity,
} from "react-native";
import SearchBar from "@/components/SearchBar";
import { useRouter } from "expo-router";
import useFetch from "@/services/useFetch";
import { fetchMovies } from "@/services/api";
import MovieCard from "@/components/MovieCard";

export default function Index() {
  const router = useRouter();
  const {
    data: movies = [],
    loading: loadingMovies,
    error: errorMovies,
    refetch: refetchMovies,
  } = useFetch(() => fetchMovies({ query: "" }), true);

  const renderHeader = () => (
    <View className="w-full flex-1 bg-primary">
      {/* Background Image */}
      <Image
        source={images.bg}
        className="absolute w-full h-full"
        resizeMode="cover"
      />

      {/* Logo */}
      <View className="items-center mt-20 mb-6">
        <Image source={icons.logo} className="w-14 h-12" resizeMode="contain" />
      </View>

      {/* SearchBar */}
      <View className="px-4">
        <SearchBar
          onPress={() => router.push("/search")}
          placeholder="Search for movies or TV series"
        />
      </View>

      {/* Loading / Error / Title */}
      {loadingMovies ? (
        <ActivityIndicator
          size="large"
          color="#a591d8ff"
          className="mt-10 self-center"
        />
      ) : errorMovies ? (
        <View className="mt-10 items-center px-6">
          <Text className="text-red-400 text-lg font-medium mb-3">
            Failed to load movies
          </Text>
          <Text className="text-red-300 text-center mb-4">
            {errorMovies.message}
          </Text>
          <TouchableOpacity
            onPress={refetchMovies}
            className="bg-secondary px-6 py-2 rounded-full"
          >
            <Text className="text-white font-medium">Retry</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <Text className="text-white text-lg font-semibold mt-6 mb-3 px-4">
          Latest Movies
        </Text>
      )}
    </View>
  );

  return (
    <View className="flex-1 bg-primary">
      <FlatList
        data={loadingMovies || errorMovies ? [] : movies}
        keyExtractor={(item, index) =>
          item.id?.toString() || index.toString()
        }
        renderItem={({ item }) => <MovieCard {...item} />}
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: "flex-start",
          gap: 16,
          marginBottom: 12,
        }}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={{
          paddingHorizontal: 12,
          paddingBottom: 32,
          paddingTop: 10,
        }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
