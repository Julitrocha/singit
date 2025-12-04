import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  option: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#E3E3EB",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginVertical: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  selected: {
    borderColor: "#6A7CFF",
    backgroundColor: "#F4F6FF",
  },
  barsWrapper: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginRight: 12,
  },
  bar: { width: 6, marginRight: 4, borderRadius: 4 },
  filled: { backgroundColor: "#6A7CFF" },
  empty: { backgroundColor: "#C3CCFF", opacity: 0.35 },
  text: { fontSize: 16, color: "#1C1C1E", fontWeight: "600" },
  textSelected: { color: "#6A7CFF" },
});
