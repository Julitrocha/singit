import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  bg: {
    flex: 1,
    paddingTop: 65,
  },

  chartCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 26,
    marginHorizontal: 22,
    marginTop: 20,
    paddingVertical: 20,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },

  chartTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#001A4D",
    marginLeft: 20,
    marginBottom: 12,
  },

  chartContainer: {
    width: "100%",
    height: 185,
    position: "relative",
  },

  chartFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 22,
    marginTop: 10,
  },

  chartFooterText: {
    fontSize: 14,
    color: "#A3A3A3",
  },


  tag: {
    position: "absolute",
    backgroundColor: "white",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E8EF",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },

  tagText: {
    fontSize: 10,
    fontWeight: "600",
    textAlign: "center",
    color: "#6A6A6A",
  },

  title: {
    marginTop: 35,
    fontSize: 30,
    fontWeight: "900",
    color: "#001A4D",
    paddingHorizontal: 24,
  },

  desc: {
    paddingHorizontal: 24,
    marginTop: 12,
    fontSize: 17,
    color: "#4A4A4A",
    lineHeight: 26,
  },

  blue: {
    color: "#64A7FF",
    fontWeight: "700",
  },
});
