import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Alert,
} from "react-native";
import Screen from "../layout/Screen";
import TopNavigationBar from "../UI/TopNavigationBar";
import users from "../../data/users";
import { determineRank } from "../../data/rank";
import challenges from "../../data/challenge";
import theme from "../../styles/theme";

const HomeScreen = ({ navigation }) => {
  // Initialisations ---------------------
  const user = users && users.length ? users[0] : null;
  const currentRank = user ? determineRank(user.CurrentPoints) : "";
  if (!user) return null;
  // State -------------------------------
  // Handlers ----------------------------
  const selectDifficulty = (difficulty) => {
    const found =
      challenges && challenges.length
        ? challenges.filter(
            (c) =>
              (c.Difficulty || "").toLowerCase() === difficulty.toLowerCase(),
          )
        : [];

    if (!found || found.length === 0) {
      Alert.alert(`No code challenge of ${difficulty} difficulty was found!`);
      return;
    }

    // If challenges exist for the difficulty, pick one at random and
    // navigate to ChallengeScreen passing it as a route param.
    const selected = found[Math.floor(Math.random() * found.length)];
    navigation.navigate("ChallengeScreen", { challenge: selected });
  };

  // View --------------------------------

  return (
    <Screen>
      <TopNavigationBar navigation={navigation} />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.difficultyWrap}>
          <Pressable
            style={styles.diffButton}
            onPress={() => selectDifficulty("Easy")}
          >
            <Text style={styles.diffText}>Easy (Beginner)</Text>
          </Pressable>
          <Pressable
            style={styles.diffButton}
            onPress={() => selectDifficulty("Medium")}
          >
            <Text style={styles.diffText}>Medium</Text>
          </Pressable>
          <Pressable
            style={styles.diffButton}
            onPress={() => selectDifficulty("Hard")}
          >
            <Text style={styles.diffText}>Hard</Text>
          </Pressable>
        </View>

        <Pressable
          style={styles.leaderboardButton}
          onPress={() => navigation.navigate("LeaderboardScreen")}
        >
          <Text style={styles.leaderboardText}>Leaderboard</Text>
        </Pressable>

        <View style={styles.rankWrap}>
          <Text style={styles.rankText}>{currentRank}</Text>
        </View>
      </ScrollView>
    </Screen>
  );
};
//TODO Update syling to match other screens
//Fix box sizes to match design
const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 24,
  },
  difficultyWrap: {
    width: theme.sizes.cardWidth,
    height: theme.sizes.diffHeight,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "space-around",
    paddingVertical: 12,
    borderRadius: 6,
  },
  diffButton: {
    width: theme.sizes.buttonWidth,
    height: 56,
    backgroundColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
  },
  diffText: {
    color: theme.colors.white,
    fontSize: theme.fonts.lg,
  },
  leaderboardButton: {
    marginTop: 18,
    width: theme.sizes.buttonWidth,
    height: theme.sizes.buttonHeight,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
  },
  leaderboardText: {
    color: theme.colors.white,
    fontSize: theme.fonts.xl,
  },
  rankWrap: {
    marginTop: 16,
    width: theme.sizes.buttonWidth,
    height: theme.sizes.buttonHeight,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
  },
  rankText: {
    color: theme.colors.white,
    fontSize: theme.fonts.xl,
  },
});

export default HomeScreen;
