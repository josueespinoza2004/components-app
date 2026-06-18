import React from "react";
import { Text, TextProps } from "react-native";

//1. Los tipos de texto permitidos en nuestra app
type TextTypes = "normal" | "h1" | "h2" | "semi-bold" | "link";

//2. Extender de TextProps para heredar onLayout, numberOfLines, etc
interface Props extends TextProps {
  className?: string;
  type?: TextTypes;
}

const ThemedText = ({ className, type = "normal", ...rest }: Props) => {
  return (
    <Text
      //3. Unimos las clases condicionalmente
      className={[
        //Color base que reacciona al sistema
        "text-light-text dark:text-dark-text",

        //Clases inyectadas segun el "type"
        type === "normal" ? "font-normal" : undefined,
        type === "h1" ? "text-3xl" : undefined,
        type === "h2" ? "text-xl" : undefined,
        type === "semi-bold" ? "font-semibold" : undefined,
        type === "link" ? "font-normal underline" : undefined,

        //Cualquier clase extra (ej. margenes)
        className,
      ].join(" ")}
      //4. Esparcimos el resto de propiedades nativas
      {...rest}
    />

  );
};

export default ThemedText;
