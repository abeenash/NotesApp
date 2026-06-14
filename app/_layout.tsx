import { Stack } from "expo-router";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import "react-native-url-polyfill/auto";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";
import "./global.css";

const HeaderLogout = () => {
  const { user, logout } = useAuth()
  return user ? (
    <TouchableOpacity
      onPress={logout} style={styles.logoutButton}>
      <Text style={styles.logoutText}>Logout</Text>
    </TouchableOpacity>
  ) : null
}

const RootLayout = () => {
  return (
    <AuthProvider>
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
            headerRight: () => <HeaderLogout />,
            contentStyle: {
              paddingHorizontal: 5,
              backgroundColor: '#fff',
            }
          }}>
          <Stack.Screen name="index" options={{ title: "Home" }} />
          <Stack.Screen name="notes" options={{ headerTitle: "Notes" }} />
          <Stack.Screen name="auth" options={{ headerTitle: "Login" }} />
        </Stack>
      </ToastProvider>
    </AuthProvider>
  )
}

const styles = StyleSheet.create({
  logoutButton: {
    marginRight: 15,
    paddingVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: '#ff3b30',
    borderRadius: 8,
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold'
  }
})

export default RootLayout
