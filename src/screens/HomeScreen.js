import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { ActivityIndicator, Alert, FlatList, Pressable, RefreshControl, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS } from "../constants/colors";
import { THEME } from "../constants/theme";
import { acceptOrder, getAssignedOrders, getAvailableOrders } from "../services/orders";
import { getToken } from "../services/storage";

function StatusChip({ status }) {
  const isDelivered = status === "Delivered";
  const isAssigned = status === "Assigned";

  let bgColor = "#FFF4D4";
  let textColor = "#B88A00";

  if (isDelivered) {
    bgColor = "#DDF7E8";
    textColor = COLORS.success;
  } else if (isAssigned) {
    bgColor = "#E0F7FA";
    textColor = "#006064";
  }

  return (
    <View style={[styles.chip, { backgroundColor: bgColor }]}>
      <Text style={[styles.chipText, { color: textColor }]}>
        {status === "Active" ? "New Order" : status}
      </Text>
    </View>
  );
}

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchOrders = async () => {
    try {
      const token = await getToken();
      if (!token) {
        navigation.replace("AgentLogin");
        return;
      }

      const [available, assigned] = await Promise.all([
        getAvailableOrders(),
        getAssignedOrders(),
      ]);

      const allOrders = [
        ...(assigned?.orders || []),
        ...(available?.orders || []),
      ];
      setOrders(allOrders);
    } catch (error) {
      console.error(error);
      Alert.alert("Error", error?.message || "Could not fetch orders. Check API.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchOrders();
    }, [])
  );

  const handleAcceptOrder = async (orderId) => {
    try {
      await acceptOrder(orderId);
      Alert.alert("Success", "Order Assigned to you!");
      fetchOrders();
    } catch (error) {
      Alert.alert("Error", error?.message || "Failed to accept");
    }
  };

  const renderItem = ({ item }) => {
    const isMyOrder = item.status === "Assigned";
    const isDelivered = item.status === "Delivered";
    const isNew = item.status === "Active";

    return (
      <View style={styles.card}>
        <View style={{ flex: 1 }}>
          <Text style={styles.brand}>{item.brand}</Text>
          <Text style={styles.weight}>{item.weight} - {item.quantity} Qty</Text>
          <StatusChip status={item.status} />
          <Text style={styles.address}>{item.address}</Text>
        </View>

        <View style={styles.rightCol}>
          {isNew && (
            <Pressable
              style={styles.btn}
              onPress={() => handleAcceptOrder(item._id)}
            >
              <Text style={styles.btnText}>Accept</Text>
            </Pressable>
          )}

          {isMyOrder && (
            <Pressable
              style={[styles.btn, { backgroundColor: COLORS.primary }]}
              onPress={() => navigation.navigate("OrderDetails", { order: item })}
            >
              <Text style={[styles.btnText, { color: "#fff" }]}>Deliver Now</Text>
            </Pressable>
          )}

          {isDelivered && (
            <Text style={{ color: COLORS.success, fontWeight: "bold" }}>Completed</Text>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.header}>My Dashboard</Text>

      {loading ? (
        <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(x) => x._id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => {
                setRefreshing(true);
                fetchOrders();
              }}
            />
          }
          ListEmptyComponent={
            <Text style={{ textAlign: "center", marginTop: 20, color: "#888" }}>
              No active orders found.
            </Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: THEME.pad, backgroundColor: COLORS.bg },
  header: { fontSize: 20, fontWeight: "800", color: COLORS.primary, marginBottom: 15 },
  card: {
    backgroundColor: "#fff", borderRadius: 12, padding: 16, marginBottom: 12,
    borderWidth: 1, borderColor: "#F0F0F0", elevation: 2, flexDirection: "row", alignItems: "center",
  },
  brand: { fontSize: 18, fontWeight: "900", color: COLORS.primary },
  weight: { fontSize: 14, color: "#555", marginVertical: 4 },
  address: { fontSize: 12, color: "#777", marginTop: 4 },
  chip: { alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, marginTop: 4 },
  chipText: { fontSize: 12, fontWeight: "700" },
  rightCol: { alignItems: "flex-end", justifyContent: "center", minWidth: 80 },
  btn: {
    backgroundColor: "#F6C453", paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: 8, alignItems: "center", justifyContent: "center", elevation: 1
  },
  btnText: { fontWeight: "700", color: "#111", fontSize: 12 },
});
