import { Stack } from "expo-router";
import { ToastProvider } from "./context/ToastContext";
import "./global.css";

const RootLayout = () => {
  return (
    <ToastProvider>
      <Stack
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
    </ToastProvider>
  )
}

export default RootLayout
