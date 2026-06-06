import { Text, View } from "react-native";

export interface Note {
    id: string;
    text: string;
}

interface NoteItemProps {
    note: Note
}

const NoteItem = ({ note }: NoteItemProps) => {
    return (
        <View className="bg-white p-4 rounded-lg mb-2">
            <Text className="text-gray-700">
                {note.text}
            </Text>
        </View>
    );
}

export default NoteItem;