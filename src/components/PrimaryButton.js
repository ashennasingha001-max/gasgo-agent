import { Pressable, StyleSheet, Text } from "react-native";
import { COLORS } from "../constants/colors";
import { THEME } from "../constants/theme";

export default function PrimaryButton({ title, onPress, style }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.btn,
        pressed && { opacity: 0.85, transform: [{ scale: 0.99 }] },
        style,
      ]}
    >
      <Text style={styles.txt}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    height: 56,
    borderRadius: THEME.radius,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    ...THEME.shadow,
  },
  txt: { color: "white", fontSize: 16, fontWeight: "800" },
});
