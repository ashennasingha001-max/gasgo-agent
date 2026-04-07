import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AgentLoginScreen from "../screens/AgentLoginScreen";
import OrderDetailsScreen from "../screens/OrderDetailsScreen";
import SettingsScreen from "../screens/SettingsScreen";
import MainTabs from "./MainTabs";

const Stack = createNativeStackNavigator();

export default function RootStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AgentLogin" component={AgentLoginScreen} />
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="OrderDetails" component={OrderDetailsScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
}
