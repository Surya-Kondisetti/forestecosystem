// app/(tabs)/animals/_layout.tsx
import { Stack } from "expo-router";
import { Colors } from "@/constants/colors";

export default function AnimalsLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: Colors.nature.darkGreen,
        },
        headerTintColor: Colors.white,
        headerTitleStyle: {
          fontWeight: "700",
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Wildlife Directory",
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{
          title: "Animal Details",
        }}
      />
    </Stack>
  );
}
