import React from "react";
import { View, StyleSheet } from "react-native";
import theme from "../../styles/theme";

const LevelProgressBar = ({ progress = 0, style }) => {
  const p = Math.max(0, Math.min(1, Number(progress) || 0));
  return (
    <View style={[styles.track, style]}>
      <View style={[styles.fill, { flex: p }]} />
      <View style={[styles.empty, { flex: 1 - p }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  track: {
    height: 10,
    width: "100%",
    backgroundColor: theme.colors.muted,
    borderRadius: 6,
    overflow: "hidden",
    flexDirection: "row",
  },
  fill: {
    backgroundColor: theme.colors.textPrimary,
  },
  empty: {
    backgroundColor: theme.colors.muted,
  },
});

export default LevelProgressBar;
