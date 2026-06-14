import { Note } from "@/components/NoteItem";
import { ID, Models, Query } from "react-native-appwrite";
import databaseService from "./databaseService";

//Appwrite database and collection id
const dbId = process.env.EXPO_PUBLIC_APPWRITE_DB_ID!
const colId = process.env.EXPO_PUBLIC_APPWRITE_COL_NOTES_ID!

type AppwriteNoteDocument = Models.Document & Note

interface NoteServiceResponse {
    data?: Note[] | Note
    error?: string
    user_id?: string
}

const noteService = {
    //get the notes
    async getNotes(userId: string): Promise<NoteServiceResponse> {
        if (!userId) {
            console.error('Error: Missing userId in getNotes')
            return { data: [], error: 'User ID is missing' }
        }
        try {
            const res = await databaseService.listDocuments<AppwriteNoteDocument>(dbId, colId, [
                Query.equal('user_id', userId)])

            if (res && "error" in res) {
                return { error: res.error }
            }

            return { data: res as unknown as Note[] }
        }
        catch (error: any) {
            console.log('Error fetching notes: ', error.message)
            return { data: [], error: error.message || "Failed to fetch notes" }
        }
    },

    //add new note
    async addNote(user_id: string, text: string): Promise<NoteServiceResponse> {
        if (!text.trim()) {
            return { error: 'Text here cannot be empty' }
        }
        const res = await databaseService.createDocument(
            dbId,
            colId,
            {
                text,
                user_id: user_id
            },
            ID.unique()
        )
        if (res && "error" in res) {
            return { error: res.error }
        }
        return { data: res as unknown as Note }
    },

    async updateNote(id: string, text: string): Promise<NoteServiceResponse> {
        const res = await databaseService.updateDocument(
            dbId,
            colId,
            id,
            {
                text
            }
        )
        if (res && "error" in res) {
            return { error: res.error }
        }
        return { data: res as unknown as Note }
    },

    async deleteNote(id: string): Promise<{ success: boolean } | { error: string }> {
        const res = await databaseService.deleteDocument(
            dbId,
            colId,
            id
        )
        if (res && "error" in res) {
            return { error: res.error }
        }
        return { success: true }
    }
}

export default noteService