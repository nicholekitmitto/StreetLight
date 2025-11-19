import { ActivityIndicator, Alert, Pressable, Text, TextInput, View } from "react-native";
import Button from "../../components/button";
import { useState } from "react";
import { setPendingUser, signIn } from "../../lib/cognito"
import { router } from "expo-router";
import { globalStyles } from "@/constants/theme";
import { setAuthData } from "@/lib/authStore";
import { useAuth } from "@/lib/AuthContext";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const { login } = useAuth();
  
    const handleLogin = async () => {
        console.log('boop')
        setError("");
        setIsLoading(true);
        try {
            const session = await signIn(username, password);
            login(session);
            setAuthData(session);
            console.log("✅ Logged in!", session);
            setIsLoading(false);
            router.replace("/(protected)");
        } catch (err: any) {
            setIsLoading(false);
            if (err.code === "NEW_PASSWORD_REQUIRED") {
                setPendingUser(err.user);
                console.log("User must change password");
                router.push({
                  pathname: "/(auth)/newPassword",
                  params: { username },
                });
                return;
              }
          
              setError(err.message || "Login failed");
            }
    }

    return (
        <View>
            <Text>Sign In</Text>
            <TextInput
                placeholder="Username"
                style={globalStyles.input}
                autoCapitalize="none"
                value={username}
                onChangeText={setUsername}
            />
            <TextInput
                placeholder="Password"
                style={globalStyles.input}
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />

            {error ? <Text style={globalStyles.error}>{error}</Text> : null}
            {/* <Pressable 
                onPress={handleLogin}>
                    <Text>Login</Text>
                </Pressable> */}
            <Button onPress={handleLogin}>
                {isLoading ? (
                    <ActivityIndicator size="small" color="lightblue"/>
                ) : (<Text>Login</Text>)}
                </Button>
        </View>
    )
}