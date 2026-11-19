import { Stack } from "expo-router";
import "../../global.css";
import { lightHeader } from "../../utils/lightHeader";

const lightScreen = {
  ...lightHeader,
  backgroundColor: "#f2f2f2"
};

export default function Layout() {
  return (
    <Stack screenOptions={{
        headerBackButtonDisplayMode: "minimal",
        animation:"none"
    }}>
      <Stack.Screen name="index" options={{ headerShown: false }} />

      <Stack.Screen name="get-started1" options={lightHeader} />
      <Stack.Screen name="get-started2" options={lightHeader} />
      <Stack.Screen name="get-started3" options={lightHeader} />

      <Stack.Screen name="login" options={lightScreen} />
      <Stack.Screen name="signup" options={lightScreen} />
      <Stack.Screen name="forgotPassword" options={lightScreen} />
    </Stack>
  );
}