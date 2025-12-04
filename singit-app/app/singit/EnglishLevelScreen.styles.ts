import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
topRow: {
  flexDirection: "row",
  alignItems: "center",
  marginLeft: 20,
  marginTop: -4,
},
character: {
  width: 128,
  height: 128,
  resizeMode: "contain",
  marginRight: -8,
},
  button: {
    backgroundColor: "#6A7CFF",
    paddingVertical: 18,
    marginHorizontal: 20,
    marginBottom: 25,
    borderRadius: 16,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
  },
});
