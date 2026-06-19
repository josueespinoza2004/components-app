import { TextInput, TextInputProps } from "react-native";

interface Props extends TextInputProps {
  className?: string;
}

const ThemedTextInput = ({ className, ...rest }: Props) => {
  return (
    <TextInput
      className="py-4 px-2 text-black dark:text-white"
      // El placeholder color no se puede manejar con Tailwind fácilmente, 
      // lo definimos de forma nativa:
      placeholderTextColor="grey" 
      {...rest}
    />
  );
};

export default ThemedTextInput;