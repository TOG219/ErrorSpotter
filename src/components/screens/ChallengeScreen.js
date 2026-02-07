import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import Screen from "../layout/Screen";
import TopNavigationBar from "../UI/TopNavigationBar";
import challenges from "../../data/challenge";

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

        <View style={styles.codeWrap}>
          {challenge ? (
            <Text style={styles.code} selectable>
              {challenge.Code}
            </Text>
          ) : (
            <Text style={styles.code}>No challenge loaded</Text>
          )}
        </View>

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
    width: 320,
    height: 56,
    backgroundColor: "#d3d3d3",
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
    width: 320,
    minHeight: 260,
    backgroundColor: "#d3d3d3",
    padding: 12,
    borderRadius: 6,
    marginBottom: 20,
  },
  code: {
    color: "#fff",
    fontFamily: "monospace",
    fontSize: 16,
    lineHeight: 22,
  },
  submitButton: {
    width: 280,
    height: 64,
    backgroundColor: "#d3d3d3",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
  },
  submitText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
  },
});

export default ChallengeScreen;
