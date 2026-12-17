import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

type NoteHeaderProps = {
  title: string;
  pinned: boolean;
  onTogglePin: () => void;
  onDelete: () => void;
};

export default function NoteHeader({
  title,
  pinned,
  onTogglePin,
  onDelete,
}: NoteHeaderProps) {
  const router = useRouter();

  return (
    <View className="flex-row items-center bg-primary  p-1 w-full">
      <View className="w-[88px] items-start">
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          className="w-11 h-11 items-center justify-center active:opacity-60"
        >
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </Pressable>
      </View>
      <Text
        numberOfLines={1}
        className="flex-1 text-center text-lg font-semibold text-white"
      >
        {title}
      </Text>
      <View className="w-[88px] flex-row justify-end">
        <Pressable
          onPress={onTogglePin}
          accessibilityRole="button"
          accessibilityLabel={pinned ? "Unpin" : "Pin"}
          accessibilityState={{ selected: pinned }}
          className="w-11 h-11 items-center justify-center active:opacity-60"
        >
          <Ionicons
            name={pinned ? "pin" : "pin-outline"}
            size={22}
            color="#FFFFFF"
            style={{ transform: [{ rotate: pinned ? "45deg" : "0deg" }] }}
          />
        </Pressable>

        <Pressable
          onPress={onDelete}
          accessibilityRole="button"
          accessibilityLabel="Delete"
          className="w-11 h-11 items-center justify-center active:opacity-60"
        >
          <Ionicons name="trash-outline" size={22} color="#FFFFFF" />
        </Pressable>
      </View>
    </View>
  );
}
