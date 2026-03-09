import React, { useState, useEffect, useRef } from "react";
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
import challenges from "../../data/challenge";
import users from "../../data/users";
import pointsByDifficulty from "../../data/points";
import theme from "../../styles/theme";

const ChallengeScreen = ({ navigation, route }) => {
  // Initialisations ---------------------
  // State -------------------------------
  const [selectedToken, setSelectedToken] = useState(null);
  const [lives, setLives] = useState(5);
  const [secondsLeft, setSecondsLeft] = useState(60); // 1 minute timer in secs, TODO make the length based on difficulty
  const timerId = useRef(null);
  const timeExpiredRef = useRef(false);
  // Handlers ----------------------------
  const handleTokenPress = (idx) => {
    setSelectedToken((prev) => (prev === idx ? null : idx));
  };

  const handleSubmit = () => {
    if (selectedToken === null) {
      Alert.alert("Please find the error!");
      return;
    }
    const tokens = tokenize(challenge ? challenge.Code : "");
    const token = tokens[selectedToken];

    if (token && token.type === "error") {
      // reward points based on challenge difficulty
      const difficulty = (challenge && challenge.Difficulty) || "Medium";
      const ADD_POINTS =
        pointsByDifficulty[difficulty] ?? pointsByDifficulty["Medium"];
      if (users && users.length) {
        users[0].CurrentPoints = (users[0].CurrentPoints || 0) + ADD_POINTS;
        users[0].TotalExperience = (users[0].TotalExperience || 0) + ADD_POINTS;
      }
      if (timerId.current) {
        clearInterval(timerId.current);
        timerId.current = null;
      }
      navigation.replace("AwardScreen", {
        addedPoints: ADD_POINTS,
        prevChallenge: challenge,
      });
    } else {
      setSelectedToken(null);
      const newLives = lives - 1;
      setLives(newLives);
      if (newLives < 0) {
        if (timerId.current) {
          clearInterval(timerId.current);
          timerId.current = null;
        }
        Alert.alert("Out of lives");
        navigation.navigate("HomeScreen");
      } else {
        Alert.alert("Wrong Answer");
      }
    }
  };

  const tokenize = (code) => {
    // Match either @...@ tokens, whitespace, or other word sequences
    const regex = /(@[^@]+@)|(\s+)|([^\s@]+)/g;
    const tokens = [];
    let match;
    while ((match = regex.exec(code)) !== null) {
      if (match[1]) tokens.push({ type: "error", text: match[1].slice(1, -1) });
      else if (match[2]) tokens.push({ type: "space", text: match[2] });
      else if (match[3]) tokens.push({ type: "word", text: match[3] });
    }
    return tokens;
  };
  // View --------------------------------
  const challenge =
    (route && route.params && route.params.challenge) ||
    (challenges && challenges.length ? challenges[0] : null);

  const formatTime = (secs) =>
    `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;

  useEffect(() => {
    timerId.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          if (timerId.current) clearInterval(timerId.current);
          return 0;
        }
        return s - 1;
      });
    }, 1000);

    return () => {
      if (timerId.current) clearInterval(timerId.current);
    };
  }, []);

  useEffect(() => {
    if (secondsLeft === 0 && !timeExpiredRef.current) {
      timeExpiredRef.current = true;
      Alert.alert("Out of time!", "", [
        { text: "OK", onPress: () => navigation.navigate("HomeScreen") },
      ]);
    }
  }, [secondsLeft, navigation]);

  return (
    <Screen>
      <TopNavigationBar navigation={navigation} />

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.timerWrap}>
          <Text style={styles.timerText}>{formatTime(secondsLeft)}</Text>
          <Text style={styles.livesText}>Lives: {lives}</Text>
        </View>

        <ScrollView
          style={styles.codeWrap}
          contentContainerStyle={styles.codeContent}
          nestedScrollEnabled={true}
        >
          {challenge ? (
            <Text style={styles.code}>
              {tokenize(challenge.Code).map((t, i) => {
                if (t.type === "space") return <Text key={i}>{t.text}</Text>;

                const isSelected = selectedToken === i;

                return (
                  <Text
                    key={i}
                    onPress={() => handleTokenPress(i)}
                    style={[
                      styles.word,
                      t.type === "error" ? styles.errorWord : null,
                      isSelected ? styles.selectedWord : null,
                    ]}
                  >
                    {t.text}
                  </Text>
                );
              })}
            </Text>
          ) : (
            <Text style={styles.code}>No challenge loaded</Text>
          )}
        </ScrollView>

        <Pressable style={styles.submitButton} onPress={handleSubmit}>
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
    color: theme.colors.white,
    fontSize: 22,
    fontWeight: "600",
  },
  livesText: {
    color: theme.colors.white,
    fontSize: 18,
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
    color: theme.colors.white,
    fontFamily: "monospace",
    fontSize: 16,
    lineHeight: 22,
    flexWrap: "wrap",
  },
  word: {
    color: theme.colors.white,
  },
  selectedWord: {
    backgroundColor: theme.colors.highlight,
    color: theme.colors.black,
  },
  errorWord: {},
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
