import { Modal, Text, TextInput, TouchableOpacity, View } from "react-native";

interface AddNoteModalProps {
    visible: boolean;
    onClose: () => void;
    onSave: () => void;
    newNote: string;
    setNewNote: (text: string) => void;
}

const AddNoteModal = ({ visible, onClose, newNote, setNewNote, onSave }: AddNoteModalProps) => {
    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent
            onRequestClose={onClose}
        >
            <View className="flex-1 justify-center items-center bg-black/50">
                <View className="bg-white px-4 py-2 border border-gray-300 w-80 rounded-lg">
                    <Text className="text-lg font-semibold text-center mb-2">Add a New Note</Text>
                    <TextInput
                        className="border border-gray-400 p-4 rounded-lg"
                        placeholder="What's on your mind?..."
                        placeholderTextColor='#aaa'
                        value={newNote}
                        onChangeText={setNewNote}
                    />
                    <View className="flex flex-row justify-between mt-4">
                        <TouchableOpacity className="px-10 py-3 bg-slate-200 rounded-lg mb-1"
                            onPress={onClose}>
                            <Text className="text-gray-500 text-center">Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity className="px-12 py-3 bg-purple-500 rounded-lg mb-1"
                            onPress={onSave}>
                            <Text className="text-white text-center">Save</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>);
}

export default AddNoteModal