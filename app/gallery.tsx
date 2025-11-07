import { router } from "expo-router";
import React, { useRef } from "react";
import {
    Animated,
    Dimensions,
    Image,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const { width, height } = Dimensions.get("window");

const images = [
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/11/ca/b6/f1/looking-towards-the-fortress.jpg?w=1000&h=-1&s=1",
  "https://cdn.kimkim.com/files/a/images/7f84c0ea61e0baab50869fa83e9d2765c08771b6/big-977320a0730e7c268aed1b3c46bec670.jpg?_gl=1*pc2tem*_gcl_au*MTc0NTgzMTcyMC4xNzYyMjY1NTc2",
  "https://media-cdn.tripadvisor.com/media/attractions-splice-spp-674x446/0a/d9/64/b9.jpg",
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0e/f5/01/e2/ain-asserdoun.jpg?w=1000&h=-1&s=1",
];

export default function App() {
  const scrollX = useRef(new Animated.Value(0)).current;

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      {/* Header avec bouton retour */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push("/modal")}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Galerie</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Galerie d'images */}
      <Animated.FlatList
        data={images}
        keyExtractor={(_, i) => String(i)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        renderItem={({ item }) => (
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: item }}
              style={styles.image}
              resizeMode="cover"
            />
          </View>
        )}
      />

      {/* Indicateurs (points) */}
      <View style={styles.dotsContainer}>
        {images.map((_, index) => {
          const inputRange = [
            (index - 1) * width,
            index * width,
            (index + 1) * width,
          ];
          const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.4, 1, 0.4],
            extrapolate: "clamp",
          });
          return <Animated.View key={index} style={[styles.dot, { opacity }]} />;
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  header: {
    marginTop: 50,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  back: {
    color: "#fff",
    fontSize: 24,
  },
  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  imageContainer: {
    width,
    height: height * 0.7,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: width * 0.9,
    height: height * 0.6,
    borderRadius: 16,
  },
  dotsContainer: {
    flexDirection: "row",
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
    marginHorizontal: 6,
  },
});
