import { View, Text, StyleSheet, Pressable, Switch, Alert } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";
import { THEME } from "../constants/theme";
import { useTheme } from "../context/ThemeContext";
import { logout } from "../services/auth";

export default function SettingsScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const { isDark, setIsDark, colors } = useTheme();

  const onLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await logout();
          navigation.replace("AgentLogin");
        },
      },
    ]);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top, backgroundColor: colors.bg }]}>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color={COLORS.primary} />
        </Pressable>

        <Text style={[styles.title, { color: colors.primary }]}>Settings</Text>
        <Text style={[styles.rowText, { color: colors.text }]}>Theme</Text>
        <View style={{ width: 44 }} />
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.rowText}>Theme</Text>
          <Switch
            value={isDark}
            onValueChange={setIsDark}
            trackColor={{ false: "#D1D5DB", true: "#111827" }}
            thumbColor={"#F3F4F6"}
          />
        </View>

        <View style={styles.divider} />

        <Pressable
          style={({ pressed }) => [styles.rowBtn, pressed && { opacity: 0.85 }]}
          onPress={() => Alert.alert("About", "GasGo Agent App v1.0.0")}
        >
          <Text style={styles.rowText}>About</Text>
          <Ionicons name="person" size={20} color={COLORS.text} />
        </Pressable>

        <View style={styles.divider} />

        <Pressable
          style={({ pressed }) => [styles.rowBtn, pressed && { opacity: 0.85 }]}
          onPress={() => Alert.alert("Support", "Contact: support@gasgo.lk")}
        >
          <Text style={styles.rowText}>Support</Text>
          <Ionicons name="help-circle" size={22} color={COLORS.text} />
        </Pressable>

        <Pressable
          onPress={onLogout}
          style={({ pressed }) => [
            styles.logoutBtn,
            pressed && { opacity: 0.9, transform: [{ scale: 0.99 }] },
          ]}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: THEME.pad, backgroundColor: COLORS.bg },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#F0F0F0",
    elevation: 2,
  },

  title: {
    flex: 1,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "900",
    color: COLORS.primary,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: THEME.radius,
    padding: 18,
    borderWidth: 1,
    borderColor: "#F0F0F0",
    elevation: 3,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
  },

  rowBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
  },

  rowText: { fontSize: 16, fontWeight: "800", color: COLORS.text },

  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 8,
  },

  logoutBtn: {
    marginTop: 16,
    backgroundColor: "#FF3B30",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    elevation: 2,
  },

  logoutText: { color: "#fff", fontWeight: "900", fontSize: 16 },
});
