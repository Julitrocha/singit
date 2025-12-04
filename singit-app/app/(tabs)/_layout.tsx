import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="singit/EnglishLevelScreen" options={{ headerShown: false }} />
      <Stack.Screen name="singit/LevelDetailsScreen" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
