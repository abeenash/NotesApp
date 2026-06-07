import { View } from "react-native";

const NoteSkeleton = () => {
    return (
        <View className="bg-white p-4 rounded-lg mb-2 animate-pulse">
            <View className="bg-gray-300 h-4 w-full rounded mb-2" />
            <View className="bg-gray-300 h-4 w-3/4 rounded" />
        </View>
    )
}

export default NoteSkeleton;