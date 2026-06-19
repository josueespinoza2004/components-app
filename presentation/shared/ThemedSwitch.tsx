import { useThemeColor } from "@/hooks/use-theme-color";
import { Platform, Pressable, Switch, View } from "react-native";
import ThemedText from "./ThemedText";

interface Props {
  text?: string;
  value: boolean;
  className?: string;
  onValueChange: (value: boolean) => void;
}

// 1. Detectamos si estamos corriendo en Android
const isAndroid = Platform.OS === "android";

const ThemedSwitch = ({ text, value, className, onValueChange }: Props) => {
  // 2. Extraemos el color primario de nuestro tema
  const switchActiveColor = useThemeColor({}, "primary");

  return (
    <Pressable
      // 3. Fila flexible, alineada al centro y con espacio en medio
      className={`flex flex-row mx-2 items-center justify-between active:opacity-80 ${className}`}
      // 4. Cambiamos el valor al tocar toda la fila
      onPress={() => onValueChange(!value)}
    >
      {/* 5. Renderizamos el texto o un View vacío para mantener la alineación */}
      {text ? <ThemedText type="h2">{text}</ThemedText> : <View />}
      
      <Switch
        value={value}
        onValueChange={onValueChange}
        // 6. Aplicamos el color de la bolita SOLO en Android
        thumbColor={isAndroid ? switchActiveColor : ""}
        trackColor={{
          false: "grey",
          true: switchActiveColor, // Color de la pista en ambas plataformas
        }}
      />
    </Pressable>
  );
};

export default ThemedSwitch;