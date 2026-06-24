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

const DynamicCollection = ({ title, products }: Props) => {
  const theme = useTheme();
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
        horizontal
        showsHorizontalScrollIndicator={false}
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: item.imageUrl }}
              style={styles.image}
            />
            <Text>{item.name}</Text>
            <Text>₹{item.price}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },
  card: {
    width: 140,
    backgroundColor: "#fff",
    padding: 10,
    marginRight: 10,
    borderRadius: 10,
  },
  image: {
    width: "100%",
    height: 90,
    borderRadius: 8,
    marginBottom: 8,
  },
});

export default React.memo(DynamicCollection);
