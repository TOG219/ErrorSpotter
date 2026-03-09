import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import theme from "../../styles/theme";

const Screen = ({ children }) => {
  // Initialisations ---------------------
  // State -------------------------------
  // Handlers ----------------------------
  // View --------------------------------

  return (
    <View style={styles.screen}>
      {children}
      <StatusBar style="light" />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    padding: 15,
    flex: 1,
    backgroundColor: theme.colors.white,
  },
});

export default Screen;
