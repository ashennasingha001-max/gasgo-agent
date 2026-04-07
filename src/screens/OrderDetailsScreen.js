import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { ActivityIndicator, Alert, Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS } from "../constants/colors";
import { THEME } from "../constants/theme";
import { completeOrder } from "../services/orders";

export default function OrderDetailsScreen({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const order = route?.params?.order;
  const [loading, setLoading] = useState(false);

  const name = order?.customer?.name || "Customer";
  const address = order?.address || "Address not provided";
  const contact = order?.customer?.phone || "0000000000";
  const qty = order?.quantity || 1;
  const itemTitle = order?.brand ? `${order.brand} ${order.weight}` : "Gas Cylinder";

  // ✅ FIX: Avoid canOpenURL (Android sometimes returns false for tel:)
  const onCall = async () => {
    const phone = String(contact || "").replace(/[^\d+]/g, ""); // keep digits/+ only
    if (!phone) return Alert.alert("Cannot call", "Phone number not available.");

    const url = `tel:${phone}`;
    try {
      await Linking.openURL(url);
    } catch (e) {
      Alert.alert("Cannot call", "Unable to open the dialer on this device.");
    }
  };

  const onOpenMap = async () => {
    const query = encodeURIComponent(address);
    const url = `https://www.google.com/maps/search/?api=1&query=${query}`;
    try {
      await Linking.openURL(url);
    } catch (e) {
      Alert.alert("Cannot open map", "Unable to open Maps right now.");
    }
  };

  const onComplete = async () => {
    Alert.alert("Confirm Delivery", "Are you sure you delivered this order?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Yes, Complete",
        onPress: async () => {
          setLoading(true);
          try {
            await completeOrder(order._id);
            Alert.alert("Success", "Order marked as Delivered!", [
              { text: "OK", onPress: () => navigation.goBack() },
            ]);
          } catch (error) {
            Alert.alert("Error", error?.message || "Something went wrong");
          } finally {
            setLoading(false);
          }
        },
      },
    ]);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.goBack()} style={styles.iconBtn}>
          <Ionicons name="chevron-back" size={24} color={COLORS.primary} />
        </Pressable>
        <Text style={styles.title}>Order Details</Text>
        <View style={{ width: 44 }} />
      </View>

      <View style={styles.card}>
        <Text style={styles.itemTitle}>{itemTitle}</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Name : </Text>
          <Text style={styles.value}>{name}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Address : </Text>
          <Text style={styles.value}>{address}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Contact : </Text>
          <Text style={styles.value}>{contact}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Quantity : </Text>
          <Text style={styles.value}>{qty} Cylinder</Text>
        </View>

        <View style={styles.actions}>
          <Pressable onPress={onCall} style={({ pressed }) => [styles.actionBtn, pressed && { opacity: 0.85 }]}>
            <Ionicons name="call" size={18} color="#111" />
            <Text style={styles.actionText}>Call</Text>
          </Pressable>

          <Pressable onPress={onOpenMap} style={({ pressed }) => [styles.actionBtn, pressed && { opacity: 0.85 }]}>
            <Ionicons name="location" size={18} color="#111" />
            <Text style={styles.actionText}>Open Map</Text>
          </Pressable>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 20 }} />
        ) : (
          <Pressable
            onPress={onComplete}
            style={({ pressed }) => [styles.completeBtn, pressed && { opacity: 0.9, transform: [{ scale: 0.99 }] }]}
          >
            <Text style={styles.completeText}>Complete Order</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: THEME.pad, backgroundColor: COLORS.bg },
  topBar: { flexDirection: "row", alignItems: "center", marginBottom: 14 },
  iconBtn: {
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
  title: { flex: 1, textAlign: "center", fontSize: 18, fontWeight: "900", color: COLORS.primary },
  card: {
    backgroundColor: "#fff",
    borderRadius: THEME.radius,
    padding: 18,
    borderWidth: 1,
    borderColor: "#F0F0F0",
    elevation: 3,
  },
  itemTitle: { fontSize: 22, fontWeight: "900", color: COLORS.primary, marginBottom: 14, letterSpacing: 0.3 },
  row: { flexDirection: "row", marginBottom: 10, flexWrap: "wrap" },
  label: { fontWeight: "900", color: COLORS.text, fontSize: 14 },
  value: { fontWeight: "600", color: COLORS.text, fontSize: 14 },
  actions: { flexDirection: "row", gap: 10, marginTop: 8, marginBottom: 14 },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#F6C453",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    elevation: 2,
  },
  actionText: { fontWeight: "900", color: "#111", fontSize: 12 },
  completeBtn: {
    alignSelf: "flex-start",
    backgroundColor: "#DDF7E8",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#C8EEDB",
    width: "100%",
    alignItems: "center",
  },
  completeText: { fontWeight: "900", color: "#16A34A" },
});
