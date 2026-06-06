import AddNoteModal from "@/components/AddNoteModal"
import { Note } from "@/components/NoteItem"
import NoteList from "@/components/NoteList"
import { useState } from "react"
import { Text, TouchableOpacity, View } from "react-native"

const NotesScreen = () => {
    const [notes, setNotes] = useState<Note[]>([
        { id: '1', text: "React Native is a framework for building mobile applications" },
        { id: '2', text: "TypeScript is a superset of JavaScript" },
        { id: '3', text: "Components are the building blocks of React Native" },
        { id: '4', text: "Styling is done using StyleSheet" },
        { id: '5', text: "State Management is done using useState" },
    ])
    const [modalVisible, setModalVisible] = useState<boolean>(false)
    const [newNote, setNewNote] = useState<string>('');

    //function to add a new note
    const addNote = () => {
        if (newNote.trim() === '') return;
        setNotes((prevNotes) => [
            ...prevNotes,
            { id: Date.now().toString(), text: newNote }
        ])
        setNewNote('')
        setModalVisible(false)
    }

    return (
        <View className="flex-1 bg-gray-200 p-5">

            <NoteList notes={notes} />

            <TouchableOpacity className="px-6 py-3 bg-purple-500 rounded-lg mb-1 fixed bottom-10"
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