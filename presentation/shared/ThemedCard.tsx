import { View, ViewProps } from "react-native";

interface Props extends ViewProps {
  className?: string;
}

// Agregamos ...rest aquí
const ThemedCard = ({ className, children, ...rest }: Props) => {
  return (
    <View
      className={`bg-white dark:bg-black/10 rounded-xl p-2 shadow shadow-black/5 ${className}`}
      {...rest} // Lo esparcimos en el View
    >
      {children}
    </View>
  );
};

export default ThemedCard;