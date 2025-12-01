import { Slot } from "expo-router";
import { StyleSheet, View } from "react-native";

export default function WelcomeLayout() {
  return (
    <View
      style={style.container}
    >
      {/* This Slot renders child screens like welcome/index.tsx */}
      <Slot />
    </View>
  );
}


const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
});