import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { COLORS } from "../constants/colors";
import AgentAccountScreen from "../screens/AgentAccountScreen";
import HomeScreen from "../screens/HomeScreen";

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: "#9AA0A6",
        tabBarStyle: {
          height: 64 + (insets.bottom || 0),
          paddingTop: 8,
          paddingBottom: 8 + (insets.bottom || 0),
          borderTopWidth: 1,
          borderTopColor: "#EEE",
          backgroundColor: "#fff",
        },
        tabBarIcon: ({ focused, color }) => {
          let icon = "ellipse";
          if (route.name === "Home") icon = focused ? "home" : "home-outline";
          if (route.name === "Account") icon = focused ? "person" : "person-outline";
          return <Ionicons name={icon} size={24} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Account" component={AgentAccountScreen} />
    </Tab.Navigator>
  );
}
