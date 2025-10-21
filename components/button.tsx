import { Colors, Radius, Spacing } from "@/constants/theme";
import { Text, Pressable, StyleSheet } from "react-native";

export interface ButtonProps {
    text: string,
    onPress: () => void
}

export default function Button({ text, onPress }: ButtonProps) {
    return (
        <Pressable
            hitSlop={{
                top: 10,
                bottom: 10,
                left: 10,
                right: 10
            }}
            style={[styles.buttonPrimary]}
            onPress={onPress}
        >
            <Text>{text}</Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    buttonPrimary: {
        backgroundColor: Colors.primary,
        height: 40,
        width: 140,
        color: "#FFF",
        justifyContent: "center",
        borderRadius: Radius.sm,
        paddingVertical: Spacing.md,
        paddingHorizontal: Spacing.md,
        alignItems: "center",
        marginVertical: Spacing.sm,
        
    }
});