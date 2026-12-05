import { Stack } from "expo-router";
import "../../global.css";
import { ScreenStyle } from "../../utils/screenStyles";









export default function Layout() {
  return (
    <Stack screenOptions={{
        animation:"none"
    }}>
      <Stack.Screen name="index" options={{ headerShown: false }} />

      <Stack.Screen name="get-started1" options={ScreenStyle} />
      <Stack.Screen name="get-started2" options={ScreenStyle}  />
      <Stack.Screen name="get-started3" options={ScreenStyle}  />

      <Stack.Screen name="login" options={ScreenStyle}  />
      <Stack.Screen name="signup" options={ScreenStyle}  />
      <Stack.Screen name="forgotPassword" options={ScreenStyle} />
    </Stack>
  );
}