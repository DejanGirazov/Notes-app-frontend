
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import TopNavigation from '@/components/TopNavigation';

export default function RegularNotesScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 px-5 pt-4">


        <TopNavigation />

        <View className="flex-1 mt-6">
          {/* Regular notes content */}
        </View>

      </View>
    </SafeAreaView>
  );
}
