import React from "react";
import {
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { handleAction } from "../actions/actionDispatcher";

type Props = {
  imageUrl: string;
  action?: {
    type: string;
    target?: string;
    productId?: string;
    url?: string;
  };
};

const BannerHero = ({ imageUrl, action }: Props) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => handleAction(action)}
    >
      <Image
        source={{ uri: imageUrl }}
        style={styles.image}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 12,
  },
});

export default React.memo(BannerHero);
