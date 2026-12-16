import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type ListNote = {
  _id: string;
  title: string;
  pinned: boolean;
  items: { _id: string; text: string; done: boolean }[];
};

type ListCardProps = {
  note: ListNote;
  onPress: () => void;
};

export default function ListCard({ note, onPress }: ListCardProps) {
  const done = note.items.filter((item) => item.done).length;
  const hidden = note.items.length - 3;

  return (
    <Pressable
      onPress={onPress}
      className="bg-surface border border-border rounded-2xl p-5 active:opacity-80"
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

      <View className="mt-4 gap-2">
        {note.items.slice(0, 3).map((item) => (
          <View key={item._id} className="flex-row items-center">
            <Ionicons
              name={item.done ? 'checkbox' : 'square-outline'}
              size={18}
              color={item.done ? '#829078' : '#756B5E'}
            />
            <Text
              numberOfLines={1}
              className={`flex-1 ml-2 text-base ${
                item.done ? 'text-secondaryText line-through' : 'text-primary'
              }`}
            >
              {item.text}
            </Text>
          </View>
        ))}
      </View>

      <Text className="mt-4 text-sm text-secondaryText">
        {done} of {note.items.length} done
        {hidden > 0 ? `, ${hidden} more` : ''}
      </Text>
    </Pressable>
  );
}