import React from "react";
import { Text } from "react-native";
import componentRegistry from "./componentRegistry";

type Props = {
  block: any;
};

export default function DynamicRenderer({ block }: Props) {
  const Component =
    componentRegistry[
      block.type as keyof typeof componentRegistry
    ];

  if (!Component) {
    console.warn(`Unsupported component: ${block.type}`);
    return null;
  }

  return <Component {...block} />;
}
