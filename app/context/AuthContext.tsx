import authService from "@/services/authService";
import { createContext, useContext, useEffect, useState } from "react";
import { Models } from "react-native-appwrite";

interface AuthContextType {
    user: Models.User<Models.Preferences> | null
    loading: boolean
    login: (email: string, password: string) => Promise<{ success: boolean } | { error: string }>
    register: (email: string, password: string) => Promise<{ success: boolean } | { error: string }>
    logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<Models.User<Models.Preferences> | null>(null)
    const [loading, setLoading] = useState<boolean>(true)

    useEffect(() => {
        checkUser()
    }, [])

    const checkUser = async () => {
        setLoading(true)
        const res = await authService.getUser()

        if (!res) {
            setUser(null)
        } else {
            setUser(res)
        }
        setLoading(false)
    }

    const login = async (email: string, password: string) => {
        const res = await authService.login(email, password)

        if (res && "error" in res) {
            return { error: res.error };
        }


        await checkUser()
        return { success: true }
    }


    const register = async (email: string, password: string) => {
        const res = await authService.register(email, password)

        if (res && "error" in res) {
            return { error: res.error }
        }

        return login(email, password) // this logs in automatically after register
    }

    const logout = async () => {
        await authService.logout()
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{
            user,
            login,
            register,
            logout,
            loading
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error("useAuth must be called from within a valid AuthProvider wrapper container.")
    }
    return context
}
