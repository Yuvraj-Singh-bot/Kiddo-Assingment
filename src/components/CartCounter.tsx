import React from "react";
import { Text, View } from "react-native";
import { useCartStore } from "../store/cartStore";

export default function CartCounter() {
  const count = useCartStore(
    (state) => state.count
  );

  return (
    <View
      style={{
        padding: 12,
        alignItems: "center",
      }}
    >
      <Text
        style={{
          fontSize: 18,
          fontWeight: "600",
        }}
      >
        Cart: {count}
      </Text>
    </View>
  );
}
