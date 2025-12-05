import { StyleSheet } from "react-native";
import BasicAnimatedValue from "./animatedValue/BasicAnimatedValue";
import BasicAnimatedValueXY from "./animatedValueXY/BasicAnimatedValueXY";
import Animated from "./animated/Animated";

export default function App() {
  return <BasicAnimatedValueXY />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
