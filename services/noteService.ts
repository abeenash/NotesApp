import { Note } from "@/components/NoteItem";
import { ID, Models } from "react-native-appwrite";
import databaseService from "./databaseService";

//Appwrite database and collection id
const dbId = process.env.EXPO_PUBLIC_APPWRITE_DB_ID!
const colId = process.env.EXPO_PUBLIC_APPWRITE_COL_NOTES_ID!

type AppwriteNoteDocument = Models.Document & Note

interface NoteServiceResponse {
    data?: Note[] | Note
    error?: string
}

const noteService = {
    //get the notes
    async getNotes(): Promise<NoteServiceResponse> {
        const res = await databaseService.listDocuments<AppwriteNoteDocument>(dbId, colId)
        if (res && "error" in res) {
            return { error: res.error }
        }
        return { data: res as Note[] }
    },

    //add new note
    async addNote(text: string): Promise<NoteServiceResponse> {
        if (!text.trim()) {
            return { error: 'Text here cannot be empty' }
        }
        const res = await databaseService.createDocument(
            dbId,
            colId,
            {
                text
            },
            ID.unique()
        )
        if (res && "error" in res) {
            return { error: res.error }
        }
        return { data: res as unknown as Note }
    },

    async updateNote(id: string, text: string): Promise<NoteServiceResponse>{
        const res = await databaseService.updateDocument(
            dbId,
            colId,
            id,
            {
                text
            }
        )
        if(res && "error" in res){
            return {error: res.error}
        }
        return {data: res as unknown as Note}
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