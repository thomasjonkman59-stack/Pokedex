import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack>
    <Stack.Screen name="index" options={{ title: "Pokedex" }} 
    />
    <Stack.Screen name="categories" options={{ title: "Filters" }} />
    <Stack.Screen name="details" 
    options={{ 
      title: "Details",
      headerBackButtonDisplayMode: "minimal",
      presentation: "card",
    sheetAllowedDetents: [0.3, 0.5, 0.7, 1],
      sheetGrabberVisible: true,
  }}
    />
  </Stack>;
}
