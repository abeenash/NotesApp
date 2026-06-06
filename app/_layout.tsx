import { Stack } from "expo-router";
import "./global.css";

const RootLayout = () => {
  return <Stack
    screenOptions={{
      headerStyle: {
        backgroundColor: '#ab62bb'
      },
      headerTintColor: '#fff',
      headerTitleStyle: {
        fontSize: 20,
        fontWeight: "bold",
      },
      contentStyle: {
        paddingHorizontal: 5,
        backgroundColor: '#fff',
      }
    }}>
    <Stack.Screen name="index" options={{ title: "Home" }} />
    <Stack.Screen name="notes" options={{ headerTitle: "Notes" }} />
  </Stack>
}

export default RootLayout
