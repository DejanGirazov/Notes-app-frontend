
import { View, Text, Pressable } from 'react-native';
import { useRouter, usePathname } from 'expo-router';

export default function TopNavigation() {
  const router = useRouter();
  const pathname = usePathname();

  const activeTab = pathname === '/professionalNotesScreen'
    ? 'professional'
    : 'regular';

  return (
    <View className="flex-row bg-surfaceSecondary rounded-xl p-1">

      <Pressable
        onPress={() => router.replace('/regularNotesScreen')}
        className={`flex-1 items-center rounded-lg py-3 ${
          activeTab === 'regular' ? 'bg-primary' : ''
        }`}
      >
        <Text className={`font-semibold ${
          activeTab === 'regular'
            ? 'text-white'
            : 'text-secondaryText'
        }`}>
          Regular
        </Text>
      </Pressable>

      <Pressable
        onPress={() => router.replace('/professionalNotesScreen')}
        className={`flex-1 items-center rounded-lg py-3 ${
          activeTab === 'professional' ? 'bg-primary' : ''
        }`}
      >
        <Text className={`font-semibold ${
          activeTab === 'professional'
            ? 'text-white'
            : 'text-secondaryText'
        }`}>
          Professional
        </Text>
      </Pressable>

    </View>
  );
}
