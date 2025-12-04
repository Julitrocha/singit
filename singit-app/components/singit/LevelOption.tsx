import React from "react";
import { TouchableOpacity, View, Text } from "react-native";
import { styles } from "./LevelOption.styles";

export type LevelOptionProps = {
  label: string;
  selected: boolean;
  bars: number[];
  filled: number;
  onPress: () => void;
};

function LevelOptionComponent({
  label,
  selected,
  bars,
  filled,
  onPress,
}: LevelOptionProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.option, selected && styles.selected]}
    >
      <View style={styles.barsWrapper}>
        {bars.map((height, index) => (
          <View
            key={index}
            style={[
              styles.bar,
              { height },
              index < filled ? styles.filled : styles.empty,
            ]}
          />
        ))}
      </View>

      <Text style={[styles.text, selected && styles.textSelected]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

export const LevelOption = React.memo(LevelOptionComponent);
export default LevelOption;
