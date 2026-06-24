import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  View,
  Text,
} from "react-native";

import CartCounter from "../components/CartCounter";
import DynamicRenderer from "../registry/DynamicRenderer";
import homepage from "../data/homepage.json";

export default function HomeScreen() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);  

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Loading State
  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" />
      </View>
    );
  }

  // Error State
  if (error) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>Something went wrong</Text>
      </View>
    );
  }

  // Success State
  return (
    <View style={{ flex: 1 }}>
      <CartCounter />

      <FlatList
        data={homepage.blocks}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <DynamicRenderer block={item} />
        )}
      />
    </View>
  );
}
