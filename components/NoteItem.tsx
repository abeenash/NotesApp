import { Ionicons } from "@expo/vector-icons";
import { useRef, useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
export interface Note {
    $id: string;
    text: string;
}

interface NoteItemProps {
    note: Note
    onDelete: (id: string) => void
    onEdit:(id: string, text: string) => void
}

const NoteItem = ({ note, onDelete, onEdit }: NoteItemProps) => {
    const [isEditing, setIsEditing] = useState<boolean>(false)
    const [editedText, setEditedText] = useState<string>(note.text)
    const inputRef = useRef<TextInput>(null)

    const handleSave = () => {
        if (editedText.trim() === '') return
        onEdit(note.$id, editedText)
        setIsEditing(false)
    }
    return (
        <View className="bg-white p-4 rounded-lg mb-2 flex-row justify-between items-center shadow-sm">

            {isEditing ? (
                <TextInput
                    className="border border-gray-400 p-4 rounded-lg"
                    ref={inputRef}
                    value={editedText}
                    onChangeText={setEditedText}
                    autoFocus
                    onSubmitEditing={handleSave}
                    returnKeyType='done'
                />
            ) : (
                <Text className="text-gray-700 flex-1 mr-4">
                    {note.text}
                </Text>
            )}
            <View className="flex-row">
                {isEditing ?
                    (
                        <TouchableOpacity
                            onPress={() => {
                                handleSave()
                                inputRef.current?.blur()
                            }}
                            className="p-2 native:p-1 active:opacity-60" >
                            <Ionicons name="save" size={20} color="#af69ed" ></Ionicons>
                        </TouchableOpacity>
                    ) : (
                        <TouchableOpacity onPress={() => setIsEditing(true)}
                            className="p-2 native:p-1 active:opacity-60">
                            <Ionicons name="pencil" size={20} color="#af69ed"></Ionicons>
                        </TouchableOpacity>
                    )}

                <TouchableOpacity onPress={() => onDelete(note.$id)}
                    className="p-2 native:p-1 active:opacity-60">
                    <Ionicons name="trash-outline" size={20} color="#ef4555"></Ionicons>
                </TouchableOpacity>
            </View>

        </View>
    );
}

export default NoteItem;