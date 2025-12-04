import { View, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";

import ContinueButton from "../../components/singit/ContinueButton";
import ProgressHeader from "../../components/singit/ProgressHeader";
import AnimatedChartLine from "../../components/singit/AnimatedChartLine";

import { styles } from "./LevelDetailsScreen.styles";

export default function LevelDetailsScreen() {
  const router = useRouter();
  const { level } = useLocalSearchParams();

  return (
    <LinearGradient
      colors={["#9BD6FF", "#EAF6FF"]}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
      style={styles.bg}
    >
      <ProgressHeader />

      <View style={styles.chartCard}>
        <Text style={styles.chartTitle}>English journey</Text>

        <View style={styles.chartContainer}>
          <AnimatedChartLine />

          <View style={[styles.tag, { top: 95, left: 30 }]}>
            <Text style={styles.tagText}>LEARN FIRST{"\n"}5 WORDS</Text>
          </View>

          <View style={[styles.tag, { top: 55, left: 130 }]}>
            <Text style={styles.tagText}>HAVE SIMPLE{"\n"}CONVERSATIONS</Text>
          </View>

          <View style={[styles.tag, { top: 20, right: 20 }]}>
            <Text style={[styles.tagText, { color: "#6EC6FF" }]}>
              PROFICIENCY
            </Text>
          </View>
        </View>

        <View style={styles.chartFooter}>
          <Text style={styles.chartFooterText}>Now</Text>
          <Text style={styles.chartFooterText}>27 days</Text>
        </View>
      </View>

      <Text style={styles.title}>{level}</Text>

      <Text style={styles.desc}>
        You're just <Text style={styles.blue}>getting started</Text>, and that’s
        exciting! We’ll guide you step by step and introduce English through
        simple, fun songs.
      </Text>

      <ContinueButton
        text="CONTINUE"
        onPress={() => router.push("/singit/EnglishLevelScreen")}
      />
    </LinearGradient>
  );
}
