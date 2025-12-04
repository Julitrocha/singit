import React, { useRef, useEffect } from "react";
import { Animated, Easing, View, Text } from "react-native";
import Svg, { Path, Circle } from "react-native-svg";
import { styles } from "./AnimatedChartLine.styles";

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export default function AnimatedChartLine() {
  const progress = useRef(new Animated.Value(0)).current;

  const chartPoints = [
    { x: 20, y: 120 },
    { x: 90, y: 105 },
    { x: 160, y: 110 },
    { x: 240, y: 75 },
    { x: 315, y: 60 },
  ];

  const buildCurve = () => {
    let d = `M ${chartPoints[0].x},${chartPoints[0].y}`;
    for (let i = 1; i < chartPoints.length; i++) {
      const prev = chartPoints[i - 1];
      const p = chartPoints[i];
      const cx = (prev.x + p.x) / 2;
      d += ` C ${cx},${prev.y} ${cx},${p.y} ${p.x},${p.y}`;
    }
    return d;
  };

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 1,
      duration: 1400,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, []);

  const PATH_LENGTH = 520;

  return (
    <View style={styles.wrapper}>
      <Svg width="100%" height="100%" viewBox="0 0 350 160">
        <Path
          d="M 0 120 H 340 M 0 95 H 340 M 0 70 H 340"
          stroke="#E8EDF5"
          strokeWidth={1.2}
        />

        <AnimatedPath
          d={buildCurve()}
          stroke="#6EC6FF"
          strokeWidth={4}
          fill="none"
          strokeDasharray={PATH_LENGTH}
          strokeDashoffset={progress.interpolate({
            inputRange: [0, 1],
            outputRange: [PATH_LENGTH, 0],
          })}
        />
        {chartPoints.map((p, i) => (
          <AnimatedCircle
            key={i}
            cx={p.x}
            cy={p.y}
            r={8}
            fill="white"
            stroke="#6EC6FF"
            strokeWidth={3}
            opacity={progress.interpolate({
              inputRange: [i * 0.2, 1],
              outputRange: [0, 1],
              extrapolate: "clamp",
            })}
          />
        ))}
      </Svg>
    </View>
  );
}
