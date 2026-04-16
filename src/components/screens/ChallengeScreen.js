import React, { useState, useEffect, useRef } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Screen from "../layout/Screen";
import TopNavigationBar from "../UI/TopNavigationBar";
import { useUser } from "../../context/UserContext";
import pointsByDifficulty from "../../data/points";
import theme from "../../styles/theme";
import { supabase } from "../../../utils/supabase";

const ChallengeScreen = ({ navigation, route }) => {
  // Initialisations ---------------------
  const { currentUser, addPointsToCurrentUser, refreshUser } = useUser();
  // State -------------------------------
  const [selectedToken, setSelectedToken] = useState(null);
  const [lives, setLives] = useState(5);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [showHint, setShowHint] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState("");
  const timerId = useRef(null);
  const timeExpiredRef = useRef(false);

  const saveAttempt = async (isCorrect) => {
    if (!challenge) return;
    
    const attemptData = {
      UserID: currentUser?.UserID,
      ChallengeID: challenge.ChallengeID,
      TimeTaken: 60 - secondsLeft,
      HintsUsed: hintUsed ? 1 : 0,
      IsCorrect: isCorrect,
      DateOfAttempt: new Date().toISOString(),
    };

    const { error } = await supabase.from("attempt").insert([attemptData]);
    if (error) console.error("Error saving attempt:", error.message);
  };
  // Handlers ----------------------------
  const handleTokenPress = (idx) => {
    setSelectedToken((prev) => (prev === idx ? null : idx));
  };

  const handleSubmit = async () => {
    setFeedbackMsg("");
    if (selectedToken === null) {
      setFeedbackMsg("Please find the error before submitting!");
      return;
    }
    const tokens = tokenize(challenge ? challenge.Code : "");
    const token = tokens[selectedToken];

    if (token && token.type === "error") {
      const difficulty = (challenge && challenge.Difficulty) || "Medium";
      const ADD_POINTS =
        pointsByDifficulty[difficulty] ?? pointsByDifficulty["Medium"];
      
      if (timerId.current) {
        clearInterval(timerId.current);
        timerId.current = null;
      }
      
      await addPointsToCurrentUser(ADD_POINTS);
      await saveAttempt(true);
      
      navigation.replace("AwardScreen", {
        addedPoints: ADD_POINTS,
        prevChallenge: challenge,
        timeTaken: 60 - secondsLeft,
      });
    } else {
      setSelectedToken(null);
      const newLives = lives - 1;
      setLives(newLives);
      if (newLives <= 0) {
        if (timerId.current) {
          clearInterval(timerId.current);
          timerId.current = null;
        }
        await saveAttempt(false);
        setFeedbackMsg("Game Over! Out of lives.");
        setTimeout(() => navigation.navigate("HomeScreen"), 1500);
      } else {
        setFeedbackMsg("Wrong Answer - Try again!");
      }
    }
  };

  const tokenize = (code) => {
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
  const challenge = route?.params?.challenge || null;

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
      saveAttempt(false);
      Alert.alert("Out of time!", "", [
        { text: "OK", onPress: () => navigation.navigate("HomeScreen") },
      ]);
    }
  }, [secondsLeft, navigation]);

  return (
    <Screen>
      <TopNavigationBar navigation={navigation} />

      <ScrollView contentContainerStyle={styles.container}>
        {/* Timer bar */}
        <LinearGradient
          colors={[
            theme.colors.brandGradientStart,
            theme.colors.brandGradientEnd,
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.timerBar}
        >
          <Text style={styles.timerText}>⏱ {formatTime(secondsLeft)}</Text>
          <Text style={styles.livesText}>❤️ {lives}</Text>
        </LinearGradient>

        {/* Code card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardHeaderIcon}>{"<>"}</Text>
            <Text style={styles.cardHeaderTitle}>Find the Error</Text>
          </View>

          <ScrollView
            style={styles.codeBlock}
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
        </View>

        {/* Submit button */}
        <Pressable onPress={handleSubmit}>
          <LinearGradient
            colors={[
              theme.colors.brandGradientStart,
              theme.colors.brandGradientEnd,
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.submitButton}
          >
            <Text style={styles.submitText}>Submit Answer</Text>
          </LinearGradient>
        </Pressable>

        {feedbackMsg ? (
           <Text style={{ color: theme.colors.error || "red", textAlign: "center", marginTop: 12, fontWeight: "700" }}>{feedbackMsg}</Text>
        ) : null}

        {/* Hint Section */}
        {challenge &&
          challenge.Hint &&
          (showHint ? (
            <View style={styles.hintContainer}>
              <Text style={styles.hintText}>💡 {challenge.Hint}</Text>
            </View>
          ) : (
            <Pressable
              onPress={() => {
                setShowHint(true);
                setHintUsed(true);
              }}
              style={styles.hintButton}
            >
              <Text style={styles.hintButtonText}>Need a Hint?</Text>
            </Pressable>
          ))}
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
  timerBar: {
    height: 72,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    gap: 16,
  },
  timerText: {
    color: theme.colors.white,
    fontSize: 28,
    fontWeight: "700",
  },
  livesText: {
    color: theme.colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
  card: {
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  cardHeaderIcon: {
    fontSize: 18,
    fontWeight: "700",
    color: theme.colors.brand,
    marginRight: 8,
  },
  cardHeaderTitle: {
    fontSize: theme.fonts.lg,
    fontWeight: "700",
    color: theme.colors.textPrimary,
  },
  codeBlock: {
    backgroundColor: theme.colors.codeBackground,
    borderRadius: 10,
    maxHeight: 260,
  },
  codeContent: {
    padding: 14,
  },
  code: {
    color: theme.colors.codeHighlight,
    fontFamily: "monospace",
    fontSize: 14,
    lineHeight: 22,
    flexWrap: "wrap",
  },
  word: {
    color: theme.colors.codeHighlight,
  },
  selectedWord: {
    backgroundColor: theme.colors.highlight,
    color: theme.colors.textPrimary,
    borderRadius: 3,
  },
  errorWord: {},
  submitButton: {
    height: 56,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  submitText: {
    color: theme.colors.white,
    fontSize: theme.fonts.lg,
    fontWeight: "700",
  },
  hintButton: {
    alignItems: "center",
    padding: 12,
    marginTop: 8,
  },
  hintButtonText: {
    color: theme.colors.brand,
    fontSize: theme.fonts.md,
    fontWeight: "600",
  },
  hintContainer: {
    backgroundColor: theme.colors.inputBackground,
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
    alignItems: "center",
  },
  hintText: {
    color: theme.colors.textPrimary,
    fontSize: theme.fonts.md,
    textAlign: "center",
  },
});

export default ChallengeScreen;
