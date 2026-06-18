import ThemedButton from "@/presentation/shared/ThemedButton";
import ThemedView from "@/presentation/shared/ThemedView";
import { useRef } from "react";
// 1. Asegúrense de importar Animated nativamente
import { Animated } from "react-native"; 

const Animation101Screen = () => {
  // 2. Valor inicial de la opacidad (0 = invisible)
  const animatedOpacity = useRef(new Animated.Value(0)).current;

  const fadeIn = () => {
    Animated.timing(animatedOpacity, {
      toValue: 1, // Queremos que sea 100% visible
      duration: 300, // 300 milisegundos
      useNativeDriver: true, // Aceleración por hardware
    }).start(); // ¡Crucial para disparar la animación!
  };

  const fadeOut = () => {
    Animated.timing(animatedOpacity, {
      toValue: 0, // Queremos que vuelva a ser invisible
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  return (
    <ThemedView margin className="justify-center items-center flex-1">
      
      {/* 3. El contenedor animado */}
      <Animated.View
        className="bg-light-secondary dark:bg-dark-secondary rounded-xl"
        style={{
          width: 150,
          height: 150,
          opacity: animatedOpacity, // Vinculamos nuestro valor aquí
        }}
      />

      {/* 4. Conectamos los botones a nuestras funciones */}
      <ThemedButton className="my-5" onPress={fadeIn}>
        Fade In
      </ThemedButton>

      <ThemedButton className="my-5" onPress={fadeOut}>
        FadeOut
      </ThemedButton>
      
    </ThemedView>
  );
};
export default Animation101Screen;
