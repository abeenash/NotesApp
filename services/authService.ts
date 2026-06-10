import { ID } from "react-native-appwrite";
import { account } from "./appwrite";

interface AuthServiceResponse {
    err?: string
}

const authService = {
    async register(email: string, password: string) {
        try {
            const res = await account.create(ID.unique(), email, password)
            return res
        } catch (error: any) {
            return { error: error.message || 'Registration failed. Please try again' }
        }
    },

    async login(email: string, password: string) {
        try {
            const res = await account.createEmailPasswordSession(email, password)
            return res
        } catch (error: any) {
            return { error: error.message || "Login failed. Please check your credentials" }
        }
    },

    //get the logged in user
    async getUser() {
        try {
            return await account.get()
        } catch (error) {
            return null
        }
    },

    //log out the user
    async logout() {
        try {
            await account.deleteSession('current')
        } catch (error: any) {
            return { error: error.message || 'Logout failed. Please try again' }
        }
    }
}

export default authService