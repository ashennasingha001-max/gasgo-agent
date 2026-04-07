import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../context/ThemeContext";
import { getAssignedOrders } from "../services/orders";
import { getToken, getUser } from "../services/storage";

export default function AgentAccountScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  const [loading, setLoading] = useState(true);
  const [completedCount, setCompletedCount] = useState(0);
  const [agentName, setAgentName] = useState("Agent");
  const [agentId, setAgentId] = useState("-");
  const [agentPhone, setAgentPhone] = useState("-");

  const fetchAccountData = async () => {
    setLoading(true);
    try {
      const token = await getToken();
      if (!token) {
        navigation.replace("AgentLogin");
        return;
      }

      // user data from storage (saved at login)
      const user = await getUser();
      if (user) {
        setAgentName(user?.name || "Agent");
        setAgentId(user?.agentId || user?._id || "-");
        setAgentPhone(user?.phone || "-");
      }

      // completed count from API
      const res = await getAssignedOrders();
      const orders = res?.orders || [];
      const delivered = orders.filter((o) => o.status === "Delivered").length;
      setCompletedCount(delivered);
    } catch (e) {
      Alert.alert("Error", e?.message || "Failed to load account info");
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchAccountData();
    }, [])
  );

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top + 12,
          backgroundColor: colors.bg,
        },
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.primary }]}>Hi Agent !!</Text>

        <Pressable onPress={() => navigation.navigate("Settings")}>
          <Ionicons name="settings-outline" size={24} color={colors.primary} />
        </Pressable>
      </View>

      {/* Card */}
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.label, { color: colors.muted }]}>Name</Text>
        <Text style={[styles.value, { color: colors.text }]}>{agentName}</Text>

        <Text style={[styles.label, { color: colors.muted }]}>Agent ID</Text>
        <Text style={[styles.value, { color: colors.text }]}>{agentId}</Text>

        <Text style={[styles.label, { color: colors.muted }]}>Contact Number</Text>
        <Text style={[styles.value, { color: colors.text }]}>{agentPhone}</Text>

        <View style={styles.divider} />

        {loading ? (
          <ActivityIndicator />
        ) : (
          <Text style={[styles.completed, { color: colors.success }]}>
            Completed Orders : {String(completedCount).padStart(2, "0")}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
  },
  card: {
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
  },
  label: {
    fontSize: 13,
    marginTop: 10,
  },
  value: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: "#EAEAEA",
    marginVertical: 14,
  },
  completed: {
    fontSize: 14,
    fontWeight: "700",
    textAlign: "center",
  },
});
