import { StyleSheet, Text, View, Animated } from "react-native";
import React, { useEffect, useRef } from "react";

const AnimatedExample = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1500,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Animated.View style={{ opacity: fadeAnim }}>
        <Text style={{ fontSize: 24 }}>Hola Mundo</Text>
      </Animated.View>
    </View>
  );
};

export default AnimatedExample;

const styles = StyleSheet.create({});
