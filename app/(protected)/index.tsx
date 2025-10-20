import { Tabs } from "expo-router";

export default function AuthedRoot() {
    return (
        <Tabs>
            <Tabs.Screen name="index" />
            <Tabs.Screen name="tester" />
        </Tabs>
    )
}