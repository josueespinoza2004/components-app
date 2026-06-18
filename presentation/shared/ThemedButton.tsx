import { Pressable, PressableProps, Text } from "react-native";

// 1. Heredamos de PressableProps para tener onPress, onLongPress, etc.
interface Props extends PressableProps {
  className?: string;
  children: string; // Obligamos a que el contenido sea un texto
}

const ThemedButton = ({ className, children, ...rest }: Props) => {
  return (
    <Pressable
      // 2. Colores temáticos dinámicos y estilos base
      className={`bg-light-primary dark:bg-dark-primary items-center rounded-xl px-6 py-2 active:opacity-80 ${className}`}
      // 3. Esparcimos las propiedades nativas (¡La magia ocurre aquí!)
      {...rest}
    >
      {/* 4. Renderizamos el texto con estilo predefinido */}
      <Text className="text-white text-2xl">{children}</Text>
    </Pressable>
  );
};

export default ThemedButton;