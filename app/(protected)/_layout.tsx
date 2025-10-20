import { Tabs } from "expo-router";

export default function ProtectedLayout() {
      
    return (
        <Tabs screenOptions={{ headerShown: false}}>
            <Tabs.Screen name="index" options={{ tabBarLabel: "Home"}} />
            <Tabs.Screen name="tester" options={{ tabBarLabel: "Tester"}} />
        </Tabs>
    )
}