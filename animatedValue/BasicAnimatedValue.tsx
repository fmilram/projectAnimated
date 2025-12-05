import React, { useRef } from "react";
import { View, Button, StyleSheet } from "react-native";
import { Animated } from "react-native";

export default function BasicAnimatedValue() {
  // Valores para controlar animaciones
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;
  const rotate = useRef(new Animated.Value(0)).current;
  const positionY = useRef(new Animated.Value(0)).current;

  // Animación para aumentar la opacidad
  const fadeIn = () => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 500,
      useNativeDriver: false,
    }).start();
  };

  // Animación para bajar la opacidad
  const fadeOut = () => {
    Animated.timing(opacity, {
      toValue: 0,
      duration: 500,
      useNativeDriver: false,
    }).start();
  };

  // Animación para aumentar el tamaño
  const grow = () => {
    scale.setValue(1);
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 2,
        duration: 500,
        useNativeDriver: false,
      }),
      Animated.timing(scale, {
        toValue: 3,
        duration: 500,
        useNativeDriver: false,
      }),
    ]).start();
  };

  // Animación para rotar 360 grados
  const rotateSquare = () => {
    rotate.setValue(0);
    Animated.timing(rotate, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  };

  const rotateInterpolate = rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  // Animación para saltar
  const jump = () => {
    positionY.setValue(0);
    Animated.sequence([
      Animated.timing(positionY, {
        toValue: -50,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(positionY, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }),
    ]).start();
  };

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.box,
          {
            opacity,
            transform: [
              { scale },
              { rotate: rotateInterpolate },
              { translateY: positionY },
            ],
            marginBottom: 20,
          },
        ]}
      />

      <View style={styles.buttonContainer}>
        <Button title="Fade In" onPress={fadeIn} />
        <Button title="Fade Out" onPress={fadeOut} />
        <Button title="Grow" onPress={grow} />
        <Button title="Rotate" onPress={rotateSquare} />
        <Button title="Jump" onPress={jump} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  box: {
    width: 100,
    height: 100,
    backgroundColor: "skyblue",
    borderRadius: 10,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 40,
    gap: 10,
    width: "90%",
  },
});
