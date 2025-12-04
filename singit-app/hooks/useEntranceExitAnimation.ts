import { useRef, useEffect } from "react";
import { Animated, Easing } from "react-native";

export default function useEntranceExitAnimation() {
  const anim = {
    character: useRef(new Animated.Value(0)).current,
    bubble: useRef(new Animated.Value(0)).current,
    options: useRef(new Animated.Value(0)).current,
    button: useRef(new Animated.Value(0)).current,
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(anim.character, {
        toValue: 1,
        duration: 450,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(anim.bubble, {
        toValue: 1,
        duration: 350,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(anim.options, {
        toValue: 1,
        duration: 450,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(anim.button, {
        toValue: 1,
        duration: 400,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const animateExit = (onFinish: () => void) => {
    Animated.parallel([
      Animated.timing(anim.character, {
        toValue: 0,
        duration: 300,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(anim.bubble, {
        toValue: 0,
        duration: 300,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(anim.options, {
        toValue: 0,
        duration: 300,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(anim.button, {
        toValue: 0,
        duration: 250,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start(onFinish);
  };

  return { anim, animateExit };
}
