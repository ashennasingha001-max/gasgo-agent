import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, TextInput, View } from "react-native";
import { THEME } from "../constants/theme";

export default function SearchBar({ value, onChangeText, placeholder }) {
  return (
    <View style={styles.wrap}>
      <Ionicons name="search" size={20} color="#777" />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder || "Search"}
        placeholderTextColor="#9AA0A6"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#fff",
    borderRadius: THEME.radius,
    paddingHorizontal: 14,
    height: 52,
    borderWidth: 1,
    borderColor: "#E6E6E6",
    elevation: 3,
    marginBottom: 14,
  },
  input: { flex: 1, fontSize: 15 },
});
