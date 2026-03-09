import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import React, { useEffect } from "react";
import Leaderboard from "../UI/Leaderboard";
import LevelProgressBar from "../UI/LevelProgressBar";
import Screen from "../layout/Screen";
import TopNavigationBar from "../UI/TopNavigationBar";
import theme from "../../styles/theme";
import users from "../../data/users";
import challenges from "../../data/challenge";

const AwardScreen = ({ navigation, route }) => {
  // Initialisations ---------------------
  const currentUser = users && users.length ? users[0] : null;
  // Always show global leaderboard on Award screen
  const displayedUsers = users;

  const level = currentUser ? Math.floor(currentUser.TotalExperience / 100) : 0;
  const progress = currentUser ? (currentUser.TotalExperience % 100) / 100 : 0;

  useEffect(() => {
    const unsubscribe = navigation.addListener("beforeRemove", (e) => {
      // Only intercept user/back actions (avoid programmatic navigation loops)
      const actionType = e?.data?.action?.type;
      if (actionType !== "GO_BACK") return;

      e.preventDefault();
      navigation.replace("HomeScreen");
    });

    return unsubscribe;
  }, [navigation]);

  const addedPoints = route && route.params && route.params.addedPoints;
  const prevChallenge = route && route.params && route.params.prevChallenge;

  const handleNextChallenge = () => {
    const difficulty = prevChallenge?.Difficulty || "Medium";
    const candidates = (challenges || []).filter(
      (c) =>
        c.Difficulty === difficulty &&
        c.ChallengeID !== prevChallenge?.ChallengeID,
    );
    const pool = candidates.length ? candidates : challenges;
    const next = pool[Math.floor(Math.random() * pool.length)];
    if (next) {
      navigation.replace("ChallengeScreen", { challenge: next });
    }
  };

  return (
    <Screen>
      <TopNavigationBar navigation={navigation} />
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Leaderboard</Text>
          <Leaderboard users={displayedUsers} currentUser={currentUser} />
        </View>

        <View style={styles.levelOuterBox}>
          <View style={styles.levelInnerBox}>
            <Text style={styles.levelInnerText}>Level {level}</Text>
            <View style={styles.progressRow}>
              <LevelProgressBar
                progress={progress}
                style={styles.progressBar}
              />
              <Text style={styles.plusText}>+{addedPoints ?? 0}</Text>
            </View>
          </View>
        </View>
        <Pressable style={styles.nextButton} onPress={handleNextChallenge}>
          <Text style={styles.nextButtonText}>Next challenge</Text>
        </Pressable>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    alignItems: "center",
  },
  card: {
    width: "100%",
    backgroundColor: theme.colors.primary,
    padding: 18,
    borderRadius: 4,
    marginBottom: 20,
    height: 440,
  },
  title: {
    fontSize: 30,
    color: theme.colors.white,
    marginBottom: 12,
  },
  list: {
    flex: 1,
  },
  item: {
    paddingVertical: 6,
  },
  itemText: {
    color: theme.colors.white,
    fontSize: 16,
  },
  currentItem: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 3,
    paddingHorizontal: 6,
  },
  currentItemText: {
    fontWeight: "700",
  },
  levelOuterBox: {
    width: "100%",
    alignItems: "center",
    marginTop: 12,
    paddingHorizontal: 8,
  },
  levelInnerBox: {
    width: "100%",
    backgroundColor: theme.colors.muted,
    paddingVertical: 18,
    paddingHorizontal: 18,
    borderRadius: 6,
    alignItems: "center",
  },
  levelInnerText: {
    color: theme.colors.white,
    fontSize: 18,
    marginBottom: 10,
    textAlign: "center",
  },
  progressBox: {
    width: "100%",
    alignItems: "center",
  },
  progressBar: {
    width: 240,
    height: 24,
    backgroundColor: theme.colors.light,
    borderRadius: 4,
    overflow: "hidden",
  },
  progressRow: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  plusText: {
    color: theme.colors.white,
    marginLeft: 12,
    fontSize: 16,
  },
  nextButton: {
    width: theme.sizes.cardWidth,
    height: 56,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
    marginTop: 16,
  },
  nextButtonText: {
    color: theme.colors.white,
    fontSize: 18,
    fontWeight: "600",
  },
});

export default AwardScreen;
