import React from "react";
import { View, StyleSheet } from "react-native";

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
    height: 18,
    width: "100%",
    backgroundColor: "#bfbfbf",
    borderRadius: 6,
    overflow: "hidden",
    flexDirection: "row",
  },
  fill: {
    backgroundColor: "#4a4a4a",
  },
  empty: {
    backgroundColor: "#e6e6e6",
  },
});

export default LevelProgressBar;
