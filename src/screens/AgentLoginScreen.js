import { useState } from "react";
import { ActivityIndicator, Alert, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import InputField from "../components/InputField";
import PrimaryButton from "../components/PrimaryButton";
import { COLORS } from "../constants/colors";
import { login } from "../services/auth";

export default function AgentLoginScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  const [agentId, setAgentId] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!agentId || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    setLoading(true);
    try {
      await login({ agentId, password, role: "agent" });
      navigation.replace("MainTabs");
    } catch (error) {
      Alert.alert("Login Failed", error?.message || "Network Error. Check IP and Server.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Image source={require("../assets/logo.png")} style={styles.logo} resizeMode="contain" />
      <Text style={styles.title}>Agent Login</Text>

      <InputField
        label="Agent ID"
        value={agentId}
        onChangeText={setAgentId}
        placeholder="Enter Agent ID"
      />
      <InputField
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      {loading ? (
        <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 26 }} />
      ) : (
        <PrimaryButton
          title="Login"
          onPress={handleLogin}
          style={{ marginTop: 26 }}
        />
      )}

      <Pressable onPress={() => navigation.navigate("Register")} style={{ marginTop: 14 }}>
        <Text style={styles.linkText}>Create an account</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 20, justifyContent: "center", backgroundColor: COLORS.bg },
  logo: { width: 90, height: 90, alignSelf: "center", marginBottom: 16 },
  title: { fontSize: 20, fontWeight: "800", color: COLORS.primary, textAlign: "center", marginBottom: 26 },
  linkText: { textAlign: "center", color: COLORS.primary, fontWeight: "700" },
});
