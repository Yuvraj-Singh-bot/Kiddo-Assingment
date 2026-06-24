import { TouchableOpacity } from "react-native";
import { useCartStore } from "../store/cartStore";
import { useTheme } from "../theme/ThemeContext";
import React from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";

type Product = {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
};

type Props = {
  title: string;
  products: Product[];
};

const ProductGrid = ({ title, products }: Props) => {
  const theme = useTheme();
  const addToCart = useCartStore(
  (state) => state.addToCart
);

  return (
    <View style={styles.container}>
      <Text
          style={[
            styles.title,
            {
              color: theme.primary,
            },
          ]}
        >
          {title}
</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={2}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: item.imageUrl }}
              style={styles.image}
            />
            <Text>{item.name}</Text>
            <Text>₹{item.price}</Text>
            <TouchableOpacity
                    onPress={addToCart}
                    style={{
                      backgroundColor: theme.primary,
                      padding: 8,
                      marginTop: 8,
                      borderRadius: 8,
                    }}
                  >
                    <Text style={{ color: "white" }}>
                      Add To Cart
                    </Text>
                  </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 10,
    margin: 5,
    borderRadius: 10,
  },
  image: {
    width: "100%",
    height: 100,
    borderRadius: 8,
    marginBottom: 8,
  },
});

export default React.memo(ProductGrid);
