import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  wrapper: {
    position: "relative",
    marginLeft: -12,
    marginTop: -4,
  },

  bubble: {
    backgroundColor: "white",
    paddingVertical: 18,
    paddingHorizontal: 28,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: "#E3E3E8",
  },

  text: {
    fontSize: 18,
    fontWeight: "700",
    color: "#001A4D",
  },

  tailBorder: {
    position: "absolute",
    left: -18,
    top: 28,
    borderTopWidth: 16,
    borderTopColor: "transparent",
    borderBottomWidth: 16,
    borderBottomColor: "transparent",
    borderRightWidth: 22,
    borderRightColor: "#E3E3E8",
  },

  tailFill: {
    position: "absolute",
    left: -16,
    top: 30,
    borderTopWidth: 14,
    borderTopColor: "transparent",
    borderBottomWidth: 14,
    borderBottomColor: "transparent",
    borderRightWidth: 20,
    borderRightColor: "white",
  },
});
