import { Stack } from "expo-router/js-stack";
import "../../global.css";
import { lightHeader } from "../../utils/lightHeader";


export default function Layout() {
  return (
    <Stack
      screenOptions={{
        detachPreviousScreen: false,
        animation:"none"
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />

      <Stack.Screen name="get-started1" options={lightHeader} />
      <Stack.Screen name="get-started2" options={lightHeader} />
      <Stack.Screen name="get-started3" options={lightHeader} />

      <Stack.Screen name="login" options={lightHeader} />
      <Stack.Screen name="signup" options={lightHeader} />
      <Stack.Screen name="forgotPassword" options={lightHeader} />
    </Stack>
  );
}