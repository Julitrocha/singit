import React, { useState } from "react";
import { View, ScrollView, Animated, TouchableOpacity, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

import ProgressHeader from "../../components/singit/ProgressHeader";
import Bubble from "../../components/singit/Bubble";
import LevelOption from "../../components/singit/LevelOption";
import useEntranceExitAnimation from "../../hooks/useEntranceExitAnimation";

import { styles } from "./EnglishLevelScreen.styles";
import { Image } from "expo-image";
import onboardingData from "../../assets/S3Assets.json";

export default function EnglishLevelScreen() {
  const [selected, setSelected] = useState("I can have simple conversations");
  const { anim, animateExit } = useEntranceExitAnimation();
  const router = useRouter();

  const LEVELS = [
    { label: "I'm a total beginner", bars: [6, 10, 14], filled: 0 },
    { label: "I understand simple sentences", bars: [6, 10, 14], filled: 1 },
    { label: "I can have simple conversations", bars: [6, 10, 14], filled: 2 },
    { label: "I speak with confidence", bars: [6, 10, 14], filled: 3 },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ProgressHeader />

      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.topRow}>
          <Animated.View
            style={{
              opacity: anim.character,
              transform: [
                {
                  translateY: anim.character.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-20, 0],
                  }),
                },
              ],
            }}
          >
            <Image
              source={{ uri: onboardingData.figures.main }}
              style={styles.character}
            />
          </Animated.View>

          <Bubble animation={anim.bubble} text="What is your English level?" />
        </View>

        <Animated.View
          style={{
            opacity: anim.options,
            transform: [
              {
                translateY: anim.options.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-14, 0],
                }),
              },
            ],
          }}
        >
          {LEVELS.map((item) => (
            <LevelOption
              key={item.label}
              label={item.label}
              bars={item.bars}
              filled={item.filled}
              selected={selected === item.label}
              onPress={() => setSelected(item.label)}
            />
          ))}
        </Animated.View>
      </ScrollView>

      <Animated.View
        style={{
          opacity: anim.button,
          transform: [
            {
              translateY: anim.button.interpolate({
                inputRange: [0, 1],
                outputRange: [-10, 0],
              }),
            },
            {
              scale: anim.button.interpolate({
                inputRange: [0, 1],
                outputRange: [0.9, 1],
              }),
            },
          ],
        }}
      >
        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            animateExit(() =>
              router.push(`/singit/LevelDetailsScreen?level=${selected}`)
            )
          }
        >
          <Text style={styles.buttonText}>CONTINUE</Text>
        </TouchableOpacity>
      </Animated.View>
    </SafeAreaView>
  );
}
