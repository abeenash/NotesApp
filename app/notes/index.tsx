import AddNoteModal from "@/components/AddNoteModal"
import { Note } from "@/components/NoteItem"
import NoteList from "@/components/NoteList"
import NoteSkeleton from "@/components/NoteSkeleton"
import noteService from '@/services/noteService'
import { Ionicons } from "@expo/vector-icons"
import { useRouter } from "expo-router"
import { useEffect, useState } from "react"
import { Alert, Text, TouchableOpacity, View } from "react-native"
import { useAuth } from "../context/AuthContext"
import { useToast } from "../context/ToastContext"

const NotesScreen = () => {
    const [notes, setNotes] = useState<Note[]>([])
    const [modalVisible, setModalVisible] = useState<boolean>(false)
    const [newNote, setNewNote] = useState<string>('')
    const [loading, setLoading] = useState<boolean>(true)
    const { showToast } = useToast()
    const router = useRouter()
    const { user, loading: authLoading } = useAuth()

    useEffect(() => {
        if (!authLoading && !user) {
            router.replace('/auth')
        }
    }, [user, authLoading])

    //fetching the notes
    useEffect(() => {
        if (user) {
            fetchNotes()
        }
    }, [user])

    const fetchNotes = async () => {
        setLoading(true)
        const res = await noteService.getNotes(user!.$id)

        if (res.error) {
            showToast(res.error, 'error')
            Alert.alert('Error', res.error)
        } else if (res.data && Array.isArray(res.data)) {
            setNotes(res.data)
        }
        setLoading(false)
    }

    //function to add a new note
    // const addNote = () => {
    //     if (newNote.trim() === '') return;
    //     setNotes((prevNotes) => [
    //         ...prevNotes,
    //         {
    //             $id: Date.now().toString(),
    //             text: newNote
    //         }
    //     ])
    //     setNewNote('')
    //     setModalVisible(false)
    // }

    const addNote = async () => {
        if (newNote.trim() === "") return

        const res = await noteService.addNote(user!.$id, newNote)

        if (res.error) {
            showToast(res.error, 'error')
        } else if (res.data && !Array.isArray(res.data)) {
            const createdNote = res.data
            setNotes((prevNotes) => [...prevNotes, createdNote])
            showToast('Your note has been created!')
        }
        setNewNote('')
        setModalVisible(false)
    }

    const editNote = async (id: string, newText: string) => {
        if (!newText.trim()) {
            Alert.alert('Error', 'Note text cannot be empty')
            return
        }
        const res = await noteService.updateNote(id, newText)
        if (res.error) {
            Alert.alert('Error', res.error)
        } else if (res.data && !Array.isArray(res.data)) {
            const updatedNote = res.data
            setNotes((prevNotes) =>
                prevNotes.map((note) =>
                    note.$id === id ?
                        { ...note, text: updatedNote.text } : note))
            showToast('Your note has been updated!', 'info')
        }
    }

    const deleteNote = async (id: string) => {
        Alert.alert("Delete Note", "Are you sure you want to delete this note?", [{
            text: 'Cancel',
            style: 'cancel'
        }, {
            text: 'Delete',
            style: 'destructive',
            onPress: async () => {
                const res = await noteService.deleteNote(id)
                if ('error' in res) {
                    showToast(res.error, 'error')
                } else {
                    setNotes(notes.filter((note) => note.$id !== id))
                    showToast('Note deleted forever.', 'info')
                }
            }
        }])
    }

    return (
        <View className="flex-1 bg-gray-200 p-5">
            {loading ? (
                <View>
                    <NoteSkeleton />
                    <NoteSkeleton />
                    <NoteSkeleton />
                    <NoteSkeleton />
                </View>
            ) : notes.length === 0 ? (
                <View className="flex-1 justify-center items-center px-6 mb-20">
                    <View className="bg-purple-100 p-6 rounded-full mb-4 shadow-sm">
                        <Ionicons name="document-text-outline" size={56} color="#a855f7" />
                    </View>
                    <Text className="text-xl font-bold text-gray-800 mb-2">Oops! No notes yet</Text>
                    <Text className="text-gray-500 text-center text-sm leading-relaxed">
                        Your secure cloud notepad is completely empty. Tap the button below to capture your very first thought!
                    </Text>
                </View>) : (
                <NoteList notes={notes}
                    onDelete={deleteNote}
                    onEdit={editNote} />
            )}
            <TouchableOpacity
                className="px-6 py-3 bg-purple-500 rounded-lg mb-1 fixed bottom-10"
                onPress={() => setModalVisible(true)}>
                <Text className="text-white font-semibold text-center">+ Add Note</Text>
            </TouchableOpacity>

            <AddNoteModal
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                newNote={newNote}
                setNewNote={setNewNote}
                onSave={addNote}
            />
        </View>
    )
}

export default NotesScreen