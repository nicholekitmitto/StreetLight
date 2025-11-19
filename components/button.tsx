import { Colors, Radius, Spacing } from "@/constants/theme";
import { ReactNode } from "react";
import { Text, Pressable, StyleSheet } from "react-native";

export interface ButtonProps {
    onPress: () => void,
    children?: ReactNode;
}

export default function Button({ onPress, children }: ButtonProps) {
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
            <Text>{children}</Text>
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
        paddingHorizontal: Spacing.md,
        alignItems: "center",
        marginVertical: Spacing.sm,
        
    }
});