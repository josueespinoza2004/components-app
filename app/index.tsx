import { animationMenuRoutes } from "@/constants/Routes";
import ThemedView from "@/presentation/shared/ThemedView";
import { Href, Link } from "expo-router";
import React from "react";

const ComponentsApp = () => {
  return (
    <ThemedView margin>
      {animationMenuRoutes.map((route, index) => (
        //Cortamos el "/index" de la ruta para que Expo no se confunda
        <Link key={index} href={route.name.split("/")[0] as Href}>
          {route.title}
        </Link>
      ))}
    </ThemedView>
  );
};

export default ComponentsApp;
