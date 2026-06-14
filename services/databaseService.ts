/*This layer is a generic utility tool.
It does not care about what kind of data you are fetching. It simply allows
you to fetch the data. It tells that you want data from backend
That is why there is absolutely ZERO mention of the word 'notes' in this file. */
import { Models } from "react-native-appwrite";
import { database } from "./appwrite";

export interface DatabaseError {
    error: string
}

const databaseService = {

    //I passed the arguments as `dbId` and `colId` so that if in the 
    //possible future, I want any other feature like profile or todo or comments,
    //then I don't need to write new database code. I call this exact function with just different IDs.
    async listDocuments<T extends Models.Document>(dbId: string, colId: string,
        queries:string[] = []
    ): Promise<T[] | DatabaseError> {
        try {
            const res = await database.listDocuments({
                databaseId: dbId,
                collectionId: colId,
                queries
            })
            return res.documents as unknown as T[] || []
        }
        catch (error: any) {
            console.error('Error fetching documents: ', error.message)
            return { error: error.message || "An error occured" }
        }
    },
    /* Say if the network drops or an ID is wrong, then without try catch,
    Appwrite will throw hard crashes like exceptions. By wrapping this 
    using try catch, I am intercepting the crash and logging it safely 
    and return a clean JS object so that my app does not blink out of
    existence for the user. */

    //for creating a note
    async createDocument<T extends Models.Document>(
        dbId: string,
        colId: string,
        data: object,
        id: string
    ): Promise<T | DatabaseError> {
        try {
            const res = await database.createDocument({
                databaseId: dbId,
                collectionId: colId,
                documentId: id,
                data: data
            })
            return res as unknown as T
        } catch (error: any) {
            console.error('Error creating document', error.message);
            return { error: error.message || "An error occured while creating" }
        }
    },

    //for updating a document
    async updateDocument<T extends Models.Document>(
        dbId: string,
        colId: string,
        id: string,
        data: object,

    ): Promise<T | DatabaseError> {
        try {
            const res = await database.updateDocument({
                databaseId: dbId,
                collectionId: colId,
                documentId: id,
                data: data
            })
            return res as unknown as T
        } catch (error: any) {
            console.error('Error updating document', error.message)
            return { error: error.message || "An error occurred while updating" }
        }
    },

    //for deleting a note (document)
    async deleteDocument(
        dbId: string,
        colId: string,
        id: string,
    ): Promise<void | DatabaseError> {
        try {
            await database.deleteDocument({
                databaseId: dbId,
                collectionId: colId,
                documentId: id
            })
        } catch (error: any) {
            console.error('Error deleting document', error.message)
            return { error: error.message || "An error occurred while deleting" }
        }
    }
}

export default databaseService