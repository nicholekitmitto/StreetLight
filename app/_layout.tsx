import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";


// export const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
export const isLoggedIn = false;

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack>
        <Stack.Protected guard={isLoggedIn}>
          <Stack.Screen name="(protected)" />
        </Stack.Protected>

        <Stack.Protected guard={!isLoggedIn}>
          <Stack.Screen name="(auth)" options={{ headerTitle: "Login"}}/>
        </Stack.Protected>
      </Stack>
      
    </SafeAreaProvider>
  );
}
