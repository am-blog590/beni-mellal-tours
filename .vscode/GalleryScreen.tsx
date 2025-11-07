import React, { useState } from 'react';
import { View, Button, StyleSheet } from 'react-native';
import { ImageGallery } from './ImageGallery';

const sampleImages: string[] = [
  'https://example.com/image1.jpg',
  'https://example.com/image2.jpg',
  'https://example.com/image3.jpg',
];

export const GalleryScreen: React.FC = () => {
  const [showGallery, setShowGallery] = useState<boolean>(true);

  if (!showGallery) return (
    <View style={styles.container}>
      <Button title="Ouvrir Galerie" onPress={() => setShowGallery(true)} />
    </View>
  );

  return <ImageGallery images={sampleImages} onClose={() => setShowGallery(false)} />;
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
