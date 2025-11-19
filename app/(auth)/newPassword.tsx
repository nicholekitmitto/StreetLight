import { SetStateAction, useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { clearPendingUser, getPendingUser, userPool } from "../../lib/cognito";

export default function NewPassword() {
  const { username } = useLocalSearchParams();
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    try {
        const user = getPendingUser();
        if (!user) {
            setError("Session expired. Please log in again.");
            return;
        }
        user.completeNewPasswordChallenge(newPassword, {}, {
            onSuccess: (session: any) => {
                console.log("✅ Password changed!");
                console.log("ID Token:", session.getIdToken().getJwtToken());
                clearPendingUser();
                router.replace("/(protected)");
            },
            onFailure: (err: { message: SetStateAction<string>; }) => {
                setError(err.message);
            },
        });
    } catch (err: any) {
      setError(err.message || "Error changing password");
    }
  };

  return (
    <View style={{ padding: 24 }}>
      <Text>Set a new password</Text>
      <TextInput
        secureTextEntry
        placeholder="New password"
        value={newPassword}
        onChangeText={setNewPassword}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          marginVertical: 12,
          padding: 8,
          borderRadius: 6,
        }}
      />
      {error ? <Text style={{ color: "red" }}>{error}</Text> : null}
      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}
