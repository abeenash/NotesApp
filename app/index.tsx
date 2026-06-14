import PostImage from "@/assets/images/post-it.png";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import {
  ActivityIndicator,
  Image,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { useAuth } from "./context/AuthContext";

const HomeScreen = () => {
  const router = useRouter()
  const { user, loading } = useAuth()

  useEffect(() => {
    if (!loading && user) {
      router.replace('/notes')
    }
  }, [user, loading])

  if (loading) {
    return <View className="justify-center items-center text-center">
      <ActivityIndicator size='large' color='#007bff' />
    </View>
  }
  return (
    <View className="flex-1 bg-gray-200 justify-center items-center p-5">
      <Image
        source={PostImage}
        className="w-24 h-24 mb-2 rounded-xl"
        resizeMode="contain"
      />
      <Text className="text-2xl font-semibold">Welcome to Notes App</Text>
      <Text className="text-lg text-gray-600 mt-2 text-center">Got any thoughts? Jot it down!</Text>
      <TouchableOpacity
        className="px-6 py-3 bg-purple-500 rounded-lg mt-4"
        onPress={() => router.push('/notes')}
      >
        <Text className="text-white font-semibold">Get started</Text>
      </TouchableOpacity>
    </View>
  );
}

export default HomeScreen
