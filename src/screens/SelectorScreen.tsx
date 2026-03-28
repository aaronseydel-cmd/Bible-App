import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStack } from '../constants/types';
import { C, F, S } from '../constants/theme';
import { STRANDS, BG_COLORS } from '../data/strands';

type Props = {
  navigation: NativeStackNavigationProp<RootStack, 'Selector'>;
};


const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - S.md * 2 - S.xs) / 2;

export default function SelectorScreen({ navigation }: Props) {
  const [selected, setSelected] = useState<number | null>(null);

  const handleOpen = () => {
    if (selected === null) return;
    navigation.navigate('Story', { strandIndex: selected });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>UNVEILED</Text>
        <Text style={styles.tagline}>
          Das Alte Testament als Rätsel.{'\n'}Jesus als Auflösung.
        </Text>
      </View>

      {/* Label */}
      <Text style={styles.label}>Bildstrang wählen</Text>

      {/* Grid */}
      <FlatList
        data={STRANDS}
        keyExtractor={(item) => String(item.n)}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => {
          const isSelected = selected === index;
          return (
            <TouchableOpacity
              style={[
                styles.card,
                { width: CARD_WIDTH },
                isSelected && styles.cardSelected,
              ]}
              activeOpacity={0.75}
              onPress={() => setSelected(index)}
            >
              {/* Coloured accent bar */}
              <View
                style={[
                  styles.accentBar,
                  { backgroundColor: BG_COLORS[item.bg] ?? C.bg2 },
                ]}
              />

              <View style={styles.cardInner}>
                {/* Number */}
                <Text style={styles.cardNum}>
                  {String(item.n).padStart(2, '0')}
                </Text>

                {/* Name */}
                <Text style={styles.cardName}>{item.name}</Text>

                {/* Key sentence */}
                <Text style={styles.cardKey} numberOfLines={2}>
                  {item.key}
                </Text>

                {/* Ref */}
                <Text style={styles.cardRef}>{item.keyRef}</Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />

      {/* CTA */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.btn, selected === null && styles.btnDisabled]}
          activeOpacity={0.8}
          onPress={handleOpen}
          disabled={selected === null}
        >
          <Text style={styles.btnText}>LEKTION ÖFFNEN</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: C.bg,
  },

  /* ── Header ── */
  header: {
    alignItems: 'center',
    paddingTop: S.xl,
    paddingBottom: S.lg,
    paddingHorizontal: S.md,
  },
  logo: {
    fontFamily: F.displayB,
    fontSize: 22,
    letterSpacing: 6,
    color: C.gold2,
    marginBottom: 8,
  },
  tagline: {
    fontFamily: F.serifI,
    fontSize: 13,
    color: C.textDim,
    textAlign: 'center',
    lineHeight: 20,
  },

  /* ── Label ── */
  label: {
    fontFamily: F.display,
    fontSize: 9,
    letterSpacing: 3,
    color: C.gold,
    textTransform: 'uppercase',
    paddingHorizontal: S.md,
    marginBottom: 12,
  },

  /* ── Grid ── */
  grid: {
    paddingHorizontal: S.md,
    paddingBottom: S.md,
  },
  row: {
    gap: S.xs,
    marginBottom: S.xs,
  },

  /* ── Card ── */
  card: {
    backgroundColor: C.bg2,
    borderWidth: 0.5,
    borderColor: C.goldBorder,
    borderRadius: 2,
    overflow: 'hidden',
  },
  cardSelected: {
    borderColor: C.gold,
    backgroundColor: C.goldDim,
  },
  accentBar: {
    height: 3,
    width: '100%',
  },
  cardInner: {
    padding: 12,
  },
  cardNum: {
    fontFamily: F.display,
    fontSize: 9,
    letterSpacing: 2,
    color: C.gold,
    marginBottom: 4,
  },
  cardName: {
    fontFamily: F.serif,
    fontSize: 14,
    color: C.text,
    marginBottom: 4,
    lineHeight: 18,
  },
  cardKey: {
    fontFamily: F.serifI,
    fontSize: 11,
    color: C.textDim,
    lineHeight: 16,
    marginBottom: 6,
  },
  cardRef: {
    fontFamily: F.display,
    fontSize: 8,
    letterSpacing: 1.5,
    color: C.gold,
    opacity: 0.6,
  },

  /* ── Footer CTA ── */
  footer: {
    paddingHorizontal: S.md,
    paddingBottom: S.md,
    paddingTop: S.sm,
  },
  btn: {
    borderWidth: 0.5,
    borderColor: C.gold,
    paddingVertical: 15,
    alignItems: 'center',
  },
  btnDisabled: {
    opacity: 0.28,
  },
  btnText: {
    fontFamily: F.displayB,
    fontSize: 10,
    letterSpacing: 4,
    color: C.gold2,
  },
});
