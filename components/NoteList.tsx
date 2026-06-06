import { FlatList } from "react-native";
import NoteItem, { Note } from "./NoteItem";

interface NoteListProps {
    notes: Note[];
}
const NoteList = ({ notes }: NoteListProps) => {
    return (
        <FlatList
            data={notes}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <NoteItem note={item} />}
        />
    )
}

export default NoteList