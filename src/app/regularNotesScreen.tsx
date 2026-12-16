import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TopNavigation from "@/components/TopNavigation";
import NoteCard from "@/components/NotesCard";
import ListCard from "@/components/ListCard";

const note = {
  _id: "123",
  title: "Gym Workout Plan",
  pinned: true,
  expirationDate: "2026-12-25T00:00:00.000Z", 
};
const list = {
  _id: '456',
  title: 'Groceries',
  pinned: false,
  items: [
    { _id: '1', text: 'Eggs', done: true },
    { _id: '2', text: 'Oats', done: false },
    { _id: '3', text: 'Coffee', done: false },
    { _id: '4', text: 'Bananas', done: false },
     { _id: '4', text: 'Bananas', done: false },
      { _id: '4', text: 'Bananas', done: false },
       { _id: '4', text: 'Bananas', done: false },
        { _id: '4', text: 'Bananas', done: false },
  ],
};

export default function RegularNotesScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 px-5 pt-4 gap-7">
        

        <TopNavigation />
        <NoteCard note={note} onPress={() => console.log("Note pressed")} />
        <ListCard note={list} onPress={()=>console.log("pressed")}/>
        <View className="flex-1 mt-6">{/* Regular notes content */}</View>
      </View>
    </SafeAreaView>
  );
}
