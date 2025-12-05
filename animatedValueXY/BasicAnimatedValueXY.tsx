import React, { useRef } from "react";
import { View, Button, StyleSheet, PanResponder } from "react-native";
import { Animated } from "react-native";

export default function BasicAnimatedValueXY() {
  // Manejar posiciones X e Y
  const square = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const colorAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const backgroundColor = colorAnim.interpolate({
    inputRange: [0, 1, 2, 3, 4],
    outputRange: ["blue", "green", "yellow", "red", "blue"],
  });

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  // Guardar el ID del listener
  const listenerId = useRef<string | null>(null);

  // Manejar gestos por pantalla
  const panResponder = useRef(
    PanResponder.create({
      // Responder a cualquier toque
      onStartShouldSetPanResponder: () => true,

      // Mantener posición
      onPanResponderGrant: () => {
        square.extractOffset();
      },

      // Actualizar posición en tiempo real
      onPanResponderMove: Animated.event(
        [null, { dx: square.x, dy: square.y }],
        { useNativeDriver: false }
      ),

      // Acción al soltar el dedo
      onPanResponderRelease: () => {
        colorAnim.setValue(0);
        rotateAnim.setValue(0);
        Animated.parallel([
          Animated.timing(colorAnim, {
            toValue: 4,
            duration: 1000,
            useNativeDriver: false,
          }),
          Animated.timing(rotateAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: false,
          }),
        ]).start();
      },
    })
  ).current;

  // Añadir listener
  const addListener = () => {
    listenerId.current = square.addListener((value) => {
      console.log("X:", value.x, "Y:", value.y);
    });
  };

  // Eliminar listener
  const removeListener = () => {
    if (listenerId.current) {
      square.removeListener(listenerId.current);
      listenerId.current = null;
    }
  };

  // Mover el cuadrado a una posición fija
  const animate = () => {
    // Combinar offset + valor actual
    square.flattenOffset();

    Animated.timing(square, {
      toValue: { x: 0, y: -50 },
      duration: 800,
      useNativeDriver: false,
    }).start();
  };

  // Detener cualquier animación
  const stopAnimation = () => {
    square.stopAnimation((value) => {
      //Mostrar donde se ha parado la animación
      console.log("DETENIDO:", value);
    });
  };

  return (
    <View style={styles.container}>
      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.box,
          { backgroundColor },
          {
            // Desplazamientos en X e Y
            transform: [
              { translateX: square.x },
              { translateY: square.y },
              { rotate },
            ],
          },
        ]}
      />

      <View style={styles.buttons}>
        <Button title="addListener" onPress={addListener} />
        <Button title="removeListener" onPress={removeListener} />
        <Button title="animate" onPress={animate} />
        <Button title="stopAnimation" onPress={stopAnimation} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  box: {
    width: 100,
    height: 100,
    backgroundColor: "skyblue",
    borderRadius: 10,
    position: "absolute",
  },
  buttons: {
    position: "absolute",
    bottom: 40,
    gap: 10,
    width: "90%",
  },
});
