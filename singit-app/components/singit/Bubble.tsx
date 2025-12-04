import { Animated, Text, View } from "react-native";
import { styles } from "./Bubble.styles";

export default function Bubble({ animation, text }: any) {
  return (
    <Animated.View
      style={[
        styles.wrapper,
        {
          opacity: animation,
          transform: [
            {
              translateY: animation.interpolate({
                inputRange: [0, 1],
                outputRange: [-10, 0],
              }),
            },
          ],
        },
      ]}
    >
      <View style={[styles.bubble, { maxWidth: 250 }]}>
        <Text style={styles.text}>{text}</Text>
      </View>

      <View style={styles.tailBorder} />
      <View style={styles.tailFill} />
    </Animated.View>
  );
}
