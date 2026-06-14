import { useAuth } from "@/app/context/AuthContext";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView, Platform,
    ScrollView,
    Text, TextInput, TouchableOpacity, View
} from "react-native";

const AuthScreen = () => {
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [confirmPassword, setConfirmPassword] = useState<string>('');
    const [isRegistering, setIsRegistering] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const { login, register } = useAuth();
    const router = useRouter();

    const handleAuth = async () => {
        setError('')

        if (!email.trim() || !password.trim()) {
            setError('Email and password are required')
            return
        }

        if (isRegistering && password !== confirmPassword) {
            setError('Passwords do not match')
            return
        }

        let res
        if (isRegistering) {
            res = await register(email, password)
        } else {
            res = await login(email, password)
        }

        if (res && 'error' in res) {
            Alert.alert('Authentication Failed', res.error)
            return
        }
        router.replace('/notes')
    }

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            className="flex-1 bg-gray-50">
            <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
                className="px-6">

                {/* The header section */}
                <View className="mb-8 items-center">
                    <Text className="text-3xl font-bold text-gray-900 tracking-right mb-2">
                        {isRegistering ? 'Create Account' : 'Welcome Back'}
                    </Text>
                    <Text className="text-gray-500 text-sm">
                        {isRegistering ? 'Sign up to sync your notes to the cloud' : 'Sign in to access your secure notepad'}
                    </Text>
                </View>

                {/*If the details are not correct, then inline error is displayed */}
                {error ?
                    <View className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4">
                        <Text className="text-red-600 text-sm font-medium text-center">{error}</Text>
                    </View> : null}
                <View className="space-y-4 mb-6">
                    <View>
                        <Text className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2 ml-1">Email Address</Text>
                        <TextInput
                            className="bg-white border border-gray-200 text-gray-800 px-4 py-3 rounded-xl text-base shadow-sm focus:border-purple-500"
                            placeholder="yourname@example.com"
                            placeholderTextColor="#9ca3af"
                            value={email}
                            onChangeText={setEmail}
                            autoCapitalize="none"
                            keyboardType="email-address">
                        </TextInput>
                    </View>

                    <View className="mt-4">
                        <Text className="text-xs font-semibold text-gray-600 uppercase mb-2 ml-1">Password</Text>
                        <TextInput
                            className="bg-white border border-gray-200 rounded-xl text-gray-800 px-4 py-3 text-base shadow-sm focus:border-purple-500"
                            placeholder="Password"
                            placeholderTextColor="#aaa"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                            textContentType="none">
                        </TextInput>
                    </View>
                    {isRegistering && (
                        <View className="mt-4">
                            <Text className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2 ml-1">Confirm Password</Text>
                            <TextInput
                                className="bg-white border border-gray-200 text-gray-800 px-4 py-3.5 rounded-xl text-base shadow-sm focus:border-purple-500"
                                placeholder="Repeat your password"
                                placeholderTextColor="#9ca3af"
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                                secureTextEntry
                                autoCapitalize="none"
                            />
                        </View>
                    )}
                </View>


                <TouchableOpacity
                    className="w-full bg-purple-600 py-4 rounded-xl shadow-md shadow-purple-200 active:bg-purple-700 mb-6"
                    onPress={handleAuth}
                    activeOpacity={0.8}>
                    <Text
                        className="text-white font-semibold text-center text-base">
                        {isRegistering ? 'Get Started' : 'Sign In'}
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => {
                        setIsRegistering(!isRegistering);
                        setError('');
                    }}
                    className="py-2"
                >
                    <Text className="text-purple-600 font-medium text-center text-sm">
                        {isRegistering ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
                    </Text>
                </TouchableOpacity>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

export default AuthScreen