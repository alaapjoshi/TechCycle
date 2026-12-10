import React from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import Animated from 'react-native-reanimated';
import { sizes, spacing, typography, ui } from '../../theme';

const AnimatedFlatList = Animated.createAnimatedComponent(FlatList);

export default function ListingCarousel({ title, items, onSelect }) {
  const { width } = useWindowDimensions();
  const cardWidth = width * sizes.carouselWidthRatio;
  const cardGap = width * sizes.carouselGapRatio;

  return (
    <View style={styles.section}>
      <Text style={styles.heading}>{title}</Text>
      <AnimatedFlatList
        contentContainerStyle={styles.list}
        scrollEventThrottle={16}
        showsHorizontalScrollIndicator={false}
        decelerationRate={0.8}
        snapToInterval={cardWidth + cardGap}
        disableIntervalMomentum
        disableScrollViewPanResponder
        snapToAlignment="center"
        data={items}
        horizontal
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => onSelect(item)}
            style={[
              ui.card,
              styles.card,
              { width: cardWidth, marginRight: cardGap },
            ]}
          >
            <Image source={{ uri: item.imageURL }} style={styles.image} />
            <Text style={styles.title}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginBottom: spacing.xl },
  heading: {
    ...typography.heading,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  list: { paddingHorizontal: spacing.lg },
  card: { overflow: 'hidden' },
  image: { width: '100%', height: sizes.listingImageHeight },
  title: { ...typography.body, fontWeight: '600', padding: spacing.md },
});
