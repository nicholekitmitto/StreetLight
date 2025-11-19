import { AuthProvider, useAuth } from "@/lib/AuthContext";
import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <AuthProvider>
      <SafeAreaProvider>
        <MainStack />
      </SafeAreaProvider>
    </AuthProvider>
  );
}

function MainStack() {
  const { session } = useAuth();

  return (
    <Stack>
      <Stack.Protected guard={session}>
        <Stack.Screen name="(protected)" />
      </Stack.Protected>

      <Stack.Protected guard={!session}>
        <Stack.Screen name="(auth)" options={{ headerTitle: "Login"}}/>
      </Stack.Protected>
    </Stack>
  )
}