import { TouchableOpacity, Text, StyleSheet, View, GestureResponderEvent } from "react-native";

type ContinueButtonProps = {
  text: string;
  onPress: (event: GestureResponderEvent) => void;
};

export default function ContinueButton({ text, onPress }: ContinueButtonProps) {
  return (
    <View style={styles.wrapper}>
      <TouchableOpacity onPress={onPress} style={styles.btn}>
        <Text style={styles.txt}>{text}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    padding: 20,
  },
  btn: {
    backgroundColor: "#647CFF",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
  },
  txt: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
