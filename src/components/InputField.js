import { StyleSheet, Text, TextInput, View } from "react-native";
import { COLORS } from "../constants/colors";
import { THEME } from "../constants/theme";

export default function InputField({ label, style, ...props }) {
  return (
    <View style={{ marginBottom: 16 }}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        style={[styles.input, style]}
        placeholderTextColor="#9AA0A6"
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  label: { marginBottom: 8, color: COLORS.text, fontSize: 14, fontWeight: "600" },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: "#E6E6E6",
    borderRadius: THEME.radius,
    paddingHorizontal: 14,
    backgroundColor: "#fff",
    ...THEME.shadow,
  },
});
