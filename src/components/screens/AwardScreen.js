import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { LinearGradient } from "expo-linear-gradient";
import Leaderboard from "../UI/Leaderboard";
import Screen from "../layout/Screen";
import TopNavigationBar from "../UI/TopNavigationBar";
import theme from "../../styles/theme";
import { useUser } from "../../context/UserContext";
import { supabase } from "../../../utils/supabase";

const AwardScreen = ({ navigation, route }) => {
  // Initialisations ---------------------
  const { users: displayedUsers, currentUser } = useUser();

  useEffect(() => {
    const unsubscribe = navigation.addListener("beforeRemove", (e) => {
      const actionType = e?.data?.action?.type;
      if (actionType !== "GO_BACK") return;
      e.preventDefault();
      navigation.replace("HomeScreen");
    });

    return unsubscribe;
  }, [navigation]);

  const addedPoints = route && route.params && route.params.addedPoints;
  const prevChallenge = route && route.params && route.params.prevChallenge;
  const timeTaken = route?.params?.timeTaken ?? 0;

  const [averageTime, setAverageTime] = useState("--");

  useEffect(() => {
    async function fetchAvg() {
      if (!prevChallenge) return;
      const { data } = await supabase
        .from("attempt")
        .select("TimeTaken")
        .eq("ChallengeID", prevChallenge.ChallengeID)
        .eq("IsCorrect", true);

      if (data && data.length > 0) {
        const total = data.reduce((acc, curr) => acc + (curr.TimeTaken || 0), 0);
        setAverageTime(Math.round(total / data.length));
      }
    }
    fetchAvg();
  }, [prevChallenge]);

  const handleNextChallenge = async () => {
    const difficulty = prevChallenge?.Difficulty || "Medium";
    const { data: candidates, error } = await supabase
      .from("challenge")
      .select("*")
      .ilike("Difficulty", difficulty)
      .neq("ChallengeID", prevChallenge?.ChallengeID || -1);

    if (candidates && candidates.length > 0) {
      const next = candidates[Math.floor(Math.random() * candidates.length)];
      navigation.replace("ChallengeScreen", { challenge: next });
    } else {
      navigation.replace("HomeScreen");
    }
  };

  return (
    <Screen>
      <TopNavigationBar navigation={navigation} />
      <ScrollView contentContainerStyle={styles.container}>
        {/* Success banner */}
        <LinearGradient
          colors={[theme.colors.successStart, theme.colors.successEnd]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.banner}
        >
          <View style={styles.bannerLeft}>
            <Text style={styles.bannerLabel}>Challenge Complete!</Text>
            <Text style={styles.bannerXP}>+{addedPoints ?? 0} XP</Text>
            <View style={styles.bannerStats}>
              <Text style={styles.bannerTime}>Completed in {timeTaken}s</Text>
              <Text style={styles.bannerAvg}>Community Avg: {averageTime}{averageTime !== "--" ? "s" : ""}</Text>
            </View>
          </View>
          <Text style={styles.bannerIcon}>📈</Text>
        </LinearGradient>

        {/* Leaderboard card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardHeaderIcon}>🏆</Text>
            <Text style={styles.cardHeaderTitle}>Leaderboard</Text>
          </View>
          <Leaderboard users={displayedUsers} currentUser={currentUser} />
        </View>

        {/* Next challenge button */}
        <Pressable onPress={handleNextChallenge}>
          <LinearGradient
            colors={[
              theme.colors.brandGradientStart,
              theme.colors.brandGradientEnd,
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.nextButton}
          >
            <Text style={styles.nextButtonText}>Next Challenge →</Text>
          </LinearGradient>
        </Pressable>
      </ScrollView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    alignItems: "stretch",
  },
  banner: {
    borderRadius: 16,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  bannerLeft: {
    gap: 4,
  },
  bannerLabel: {
    color: theme.colors.white,
    fontSize: theme.fonts.sm,
    fontWeight: "600",
    opacity: 0.9,
  },
  bannerXP: {
    color: theme.colors.white,
    fontSize: 28,
    fontWeight: "800",
  },
  bannerTime: {
    color: theme.colors.white,
    fontSize: 15,
    fontWeight: "600",
    opacity: 0.9,
  },
  bannerAvg: {
    color: theme.colors.white,
    fontSize: 13,
    fontWeight: "500",
    opacity: 0.8,
  },
  bannerStats: {
    marginTop: 4,
    gap: 2,
  },
  bannerIcon: {
    fontSize: 36,
  },
  card: {
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    maxHeight: 460,
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
    overflow: "hidden",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  cardHeaderIcon: {
    fontSize: 22,
    marginRight: 8,
  },
  cardHeaderTitle: {
    fontSize: theme.fonts.lg,
    fontWeight: "700",
    color: theme.colors.textPrimary,
  },
  nextButton: {
    height: 56,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  nextButtonText: {
    color: theme.colors.white,
    fontSize: theme.fonts.lg,
    fontWeight: "700",
  },
});

export default AwardScreen;
