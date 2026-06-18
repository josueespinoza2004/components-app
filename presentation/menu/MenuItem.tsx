import { useThemeColor } from "@/hooks/use-theme-color";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Href, router } from "expo-router";
import { Pressable, View } from "react-native";
import ThemedText from "../shared/ThemedText";

interface Props {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  name: string;
  isFirst?: boolean;
  isLast?: boolean;
}

const MenuItem = ({
  title,
  icon,
  name,
  isFirst = false,
  isLast = false,
}: Props) => {
  // 1. Limpiamos la ruta (quitamos el /index)
  const [routeName] = name.split("/");
  
  // 2. Obtenemos el color primario actual
  const primaryColor = useThemeColor({}, "primary");

  return (
    <Pressable
      // 3. Navegación al tocar
      onPress={() => router.push(routeName as Href)}
      className="bg-white dark:bg-black/15 px-5 py-5"
      style={{
        // 4. Estilos condicionales para los bordes usando Spread Operator
        ...(isFirst && {
          borderTopLeftRadius: 15,
          borderTopRightRadius: 15,
          paddingTop: 20,
        }),
        ...(isLast && {
          borderBottomLeftRadius: 15,
          borderBottomRightRadius: 15,
          paddingTop: 20,
        }),
      }}
    >
      <View className="flex-row items-center">
        {/* Renderizamos el ícono y nuestro ThemedText */}
        <Ionicons name={icon} size={24} color={primaryColor} className="mr-5" />
        <ThemedText type="h2">{title}</ThemedText>
      </View>
    </Pressable>
  );
};

export default MenuItem;