import React, { useState } from 'react';
import { View, Image, StyleSheet, Dimensions, Text, TouchableOpacity } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { PanGestureHandler, PanGestureHandlerGestureEvent } from 'react-native-gesture-handler';

interface Props {
  images: string[];
  onClose: () => void;  // Fonction bouton retour
}

export const ImageGallery: React.FC<Props> = ({ images, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const { width } = Dimensions.get('window');

  const handleSwipe = (event: PanGestureHandlerGestureEvent) => {
    const { translationX } = event.nativeEvent;
    if (translationX > 50) prevImage();
    else if (translationX < -50) nextImage();
  };

  const nextImage = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prevImage = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.closeButton} onPress={onClose}>
        <Text style={{ color: 'white', fontSize: 20 }}>Retour</Text>
      </TouchableOpacity>

      <PanGestureHandler onGestureEvent={handleSwipe}>
        <Animated.Image
          key={currentIndex}
          source={{ uri: images[currentIndex] }}
          style={[styles.image, { width, height: '80%' }]}
          resizeMode="cover"
          entering={FadeIn}
          exiting={FadeOut}
        />
      </PanGestureHandler>

      <Text style={styles.counter}>{`${currentIndex + 1} / ${images.length}`}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black', justifyContent: 'center', alignItems: 'center' },
  image: { borderRadius: 10 },
  closeButton: { position: 'absolute', top: 50, left: 20, zIndex: 10 },
  counter: { position: 'absolute', bottom: 30, color: 'white', fontSize: 16 },
});
