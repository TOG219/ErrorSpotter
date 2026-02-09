import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Screen from "../layout/Screen";
import TopNavigationBar from "../UI/TopNavigationBar";
import challenges from "../../data/challenge";
import theme from "../../styles/theme";

const ChallengeScreen = ({ navigation, route }) => {
  // Initialisations ---------------------
  // State -------------------------------
  // Handlers ----------------------------
  // View --------------------------------
  const challenge =
    (route && route.params && route.params.challenge) ||
    (challenges && challenges.length ? challenges[0] : null);

  return (
    <Screen>
      <TopNavigationBar navigation={navigation} />

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.timerWrap}>
          <Text style={styles.timerText}>0:06</Text>
        </View>

        <ScrollView
          style={styles.codeWrap}
          contentContainerStyle={styles.codeContent}
          nestedScrollEnabled={true}
        >
          {challenge ? (
            <Text style={styles.code} selectable>
              {challenge.Code}
            </Text>
          ) : (
            <Text style={styles.code}>No challenge loaded</Text>
          )}
        </ScrollView>

        <Pressable style={styles.submitButton} onPress={() => {}}>
          <Text style={styles.submitText}>Submit</Text>
        </Pressable>
      </ScrollView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 20,
  },
  timerWrap: {
    width: theme.sizes.cardWidth,
    height: theme.sizes.timerHeight,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
    marginBottom: 16,
  },
  timerText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "600",
  },
  codeWrap: {
    width: theme.sizes.cardWidth,
    maxHeight: theme.sizes.diffHeight,
    backgroundColor: theme.colors.primary,
    borderRadius: 6,
    marginBottom: 20,
  },
  codeContent: {
    padding: 12,
  },
  code: {
    color: "#fff",
    fontFamily: "monospace",
    fontSize: 16,
    lineHeight: 22,
    flexWrap: "wrap",
  },
  submitButton: {
    width: theme.sizes.buttonWidth,
    height: theme.sizes.buttonHeight,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
  },
  submitText: {
    color: theme.colors.white,
    fontSize: theme.fonts.xl,
    fontWeight: "600",
  },
});

export default ChallengeScreen;
