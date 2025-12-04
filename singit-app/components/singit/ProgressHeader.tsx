import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import GiftIcon from "../../assets/singit/Gift.svg";

export default function ProgressHeader() {
  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.backTouchable}>
        <Text style={styles.backArrow}>{"<"}</Text>
      </TouchableOpacity>

      <View style={styles.progressContainer}>
        <View style={styles.progressBg}>
          <View style={styles.progressFill} />
        </View>

        <View style={styles.giftWrapper}>
          <GiftIcon width={34} height={34} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 5,
    paddingBottom: 14,
  },

  backTouchable: {
    padding: 10,
  },

  backArrow: {
    fontSize: 26,
    color: "#1A1A1A",
  },

  progressContainer: {
    flex: 1,
    justifyContent: "center",
    marginLeft: 10,
  },

  progressBg: {
    width: "100%",
    height: 14,
    backgroundColor: "#F0F1FF",
    borderRadius: 20,
    justifyContent: "center",
  },

  progressFill: {
    height: 14,
    width: "35%",
    backgroundColor: "#7B8CFF",
    borderRadius: 20,
  },

  giftWrapper: {
    position: "absolute",
    right: -16,
    top: -10,
  },
});
