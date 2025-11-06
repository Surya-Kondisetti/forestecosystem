// app/(tabs)/home/_layout.tsx
import { Stack } from "expo-router";
import { Colors } from "@/constants/colors";

export default function HomeLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Dashboard",
          headerShown: false,
        }}
      />
    </Stack>
  );
}
