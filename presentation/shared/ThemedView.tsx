import { useThemeColor } from "@/hooks/use-theme-color";
import React from "react";
import { View, ViewProps } from "react-native";
import { Text } from "react-native-gesture-handler";
import { useSafeAreaInsets } from "react-native-safe-area-context";

//1. Extendemos las propiedades nativas y agregamos las nuestras
interface Props extends ViewProps {
  className?: string;
  margin?: boolean;
  safe?: boolean;
  bgColor?: string;
}

const ThemedView = ({
  style,
  className,
  margin = false,
  safe = false,
  bgColor,
  children,
}: Props) => {
  //2. Extraemos el color de fondo del tema actual
  const themeBackgroundColor = useThemeColor({}, "background");

  //3. Si nos pasan un manual lo usamos, sino usamos el del tema
  const backgroundColor = bgColor ?? themeBackgroundColor;

  //4. Hook para saber el tama, o de la camara frontal/ muesca
  const safeArea = useSafeAreaInsets();

  return (
    <View
      style={[
        {
          backgroundColor: backgroundColor,
          flex: 1,
          paddingTop: safe ? safeArea.top : 0,
          marginHorizontal: margin ? 10 : 0,
        },
        style, //Respetamos si el desarrollador manda otro style adicional
      ]}
      className={className}
    >
      <Text>{children}</Text>
    </View>
  );
};

export default ThemedView;
