import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Note = {
  _id: string;
  title: string;
  pinned: boolean;
  expirationDate: string | null;
};

type NoteCardProps = {
  note: Note;
  onPress: () => void;
};

export default function NoteCard({ note, onPress }: NoteCardProps) {
  const expires = note.expirationDate
    ? `Expires ${new Date(note.expirationDate).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        timeZone: 'UTC',
      })}`
    : 'No expiration';

  return (
    <Pressable
      onPress={onPress}
      className="bg-surface border border-border  rounded-2xl p-5 active:opacity-80"
    >
      <View className="flex-row items-start justify-between">
        <Text
          numberOfLines={2}
          className="flex-1 mr-3 text-2xl font-semibold leading-8 text-primary"
        >
          {note.title}
        </Text>

        {note.pinned && <Ionicons name="pin" size={18} color="#829078" />}
      </View>

      <View className="border-t border-border mt-7 pt-3">
        <Text className="text-sm text-secondaryText">{expires}</Text>
      </View>
    </Pressable>
  );
}