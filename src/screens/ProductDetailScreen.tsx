import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
} from "react-native";

export default function ProductDetailScreen() {
  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        backgroundColor: "#FFFFFF",
      }}
    >
      <Image
        source={{
          uri: "https://picsum.photos/500",
        }}
        style={{
          width: "100%",
          height: 250,
          borderRadius: 12,
        }}
      />

      <Text
        style={{
          fontSize: 24,
          fontWeight: "bold",
          marginTop: 20,
        }}
      >
        Toy Car
      </Text>

      <Text
        style={{
          fontSize: 20,
          color: "#FF9933",
          marginTop: 8,
        }}
      >
        ₹499
      </Text>

      <Text
        style={{
          marginTop: 16,
          fontSize: 16,
          lineHeight: 24,
        }}
      >
        A fun and durable toy car designed for kids.
        Built with safe materials and perfect for
        indoor and outdoor play.
      </Text>

      <TouchableOpacity
        style={{
          backgroundColor: "#FF9933",
          padding: 14,
          borderRadius: 10,
          marginTop: 24,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: "white",
            fontWeight: "bold",
            fontSize: 16,
          }}
        >
          Add To Cart
        </Text>
      </TouchableOpacity>
    </View>
  );
}
