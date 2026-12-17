import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TopNavigation from "@/components/TopNavigation";
import ProjectCard from "@/components/ProjectCard";
import NoteHeader from "@/components/NoteHeader";
const project = {
  _id: "6b148fe4d5ac68af1f6a1c18",
  title: "test app V2",
  description: "Very very good app",
  pinned: true,
  state: "paused",
  updatedAt: "2026-12-05T22:35:11.173Z",
};

export default function ProfessionalNotesScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background">
       <NoteHeader
            title={"title"}
            pinned={false}
            onTogglePin={()=>console.log}
            onDelete={()=>console.log}
          />
      <View className="flex-1 px-5 pt-4">
        <TopNavigation />

        <View className="flex-1 mt-6">
         
          <ProjectCard
            note={project}
            onPress={() => console.log("Project pressed")}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
