import { Alert, Pressable, Text, View } from "react-native";
import Button from "../../components/button";

export default function Login() {
    const handleLogin = () => {
        Alert.alert(
            "hello"
        )
    }

    return (
        <View>
            <Text>Login here</Text>
            <Pressable 
                onPress={handleLogin}>
                    <Text>Login</Text>
                </Pressable>
            <Button onPress={handleLogin} text="Loginboop"/>
        </View>
    )
}