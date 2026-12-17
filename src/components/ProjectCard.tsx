import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type ProjectNote = {
  _id: string;
  title: string;
  description?: string;
  pinned: boolean;
  state: string;
  updatedAt: string;
};

type ProjectCardProps = {
  note: ProjectNote;
  onPress: () => void;
};

export default function ProjectCard({ note, onPress }: ProjectCardProps) {
  const state = note.state.charAt(0).toUpperCase() + note.state.slice(1);

  const updated = new Date(note.updatedAt).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });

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

      {!!note.description && (
        <Text numberOfLines={2} className="mt-2 text-base text-secondaryText">
          {note.description}
        </Text>
      )}

      <View className="flex-row items-center justify-between  mt-5 pt-3">
        <View className="rounded-full bg-surfaceSecondary px-3 py-1">
          <Text className="text-sm text-primary">{state}</Text>
        </View>
        <Text className="text-sm text-secondaryText">Updated {updated}</Text>
      </View>
    </Pressable>
  );
}