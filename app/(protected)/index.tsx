import { useAuth } from "@/lib/AuthContext";
import { Tabs, router } from "expo-router";
import { View, Button, Text } from "react-native";

export default function AuthedRoot() {
    const { logout } = useAuth();

    const handleLogout = async () => {
        logout();
        router.replace("/(auth)/login");
    };
    return (
        <View style={{ padding: 24 }}>
            <Text>Welcome to the protected area 🎉</Text>
            <Button title="Log Out" onPress={handleLogout} />
        </View>
    )
}