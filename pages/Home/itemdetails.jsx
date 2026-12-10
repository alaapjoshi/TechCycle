import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { colors, sizes, spacing, typography, ui } from '../../theme';

export default function ItemDetailsScreen({ route }) {
  const { title, imageUrl, desc, price, condition } = route.params;

  return (
    <ScrollView style={ui.screen} contentContainerStyle={styles.content}>
      <View style={[ui.card, styles.card]}>
        <Image source={{ uri: imageUrl }} style={styles.image} />
        <View style={styles.details}>
          <Text style={typography.title}>{title}</Text>
          <Text style={typography.body}>{desc}</Text>
          <Text style={typography.caption}>Condition: {condition}</Text>
          <Text style={styles.price}>{price}</Text>
        </View>
      </View>
      <TouchableOpacity style={ui.button} onPress={() => {}}>
        <Text style={ui.buttonText}>Buy Now</Text>
      </TouchableOpacity>
      <View style={styles.message}>
        <TextInput
          placeholder="Send a Message"
          placeholderTextColor={colors.muted}
          style={[ui.card, ui.input, styles.messageInput]}
        />
        <TouchableOpacity style={ui.button} onPress={() => {}}>
          <Text style={ui.buttonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    paddingBottom: sizes.tabClearance,
    gap: spacing.lg,
  },
  card: { overflow: 'hidden' },
  image: { width: '100%', height: sizes.detailsImageHeight },
  details: { padding: spacing.lg, gap: spacing.sm },
  price: { ...typography.title, color: colors.accent },
  message: { flexDirection: 'row', gap: spacing.sm },
  messageInput: { flex: 1 },
});
