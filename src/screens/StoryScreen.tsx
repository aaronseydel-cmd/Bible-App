import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStack } from '../constants/types';
import { STRANDS, BG_COLORS } from '../data/strands';
import { C, F, S } from '../constants/theme';

type Props = {
  navigation: NativeStackNavigationProp<RootStack, 'Story'>;
  route: RouteProp<RootStack, 'Story'>;
};

export default function StoryScreen({ navigation, route }: Props) {
  const strand = STRANDS[route.params.strandIndex];
  const bg = BG_COLORS[strand.bg] ?? C.bg;

  return (
    <View style={[styles.root, { backgroundColor: bg }]}>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>

        {/* Back */}
        <TouchableOpacity
          style={styles.back}
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>

        {/* Placeholder content */}
        <View style={styles.center}>
          <Text style={styles.num}>
            {String(strand.n).padStart(2, '0')}
          </Text>
          <Text style={styles.name}>{strand.name}</Text>
          <View style={styles.divider} />
          <Text style={styles.key}>{strand.key}</Text>
          <Text style={styles.ref}>{strand.keyRef}</Text>
        </View>

        {/* Reflection question preview */}
        <View style={styles.rqWrap}>
          <Text style={styles.rqLabel}>Reflexion</Text>
          <Text style={styles.rq}>{strand.rq}</Text>
        </View>

      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safe: { flex: 1 },

  back: {
    paddingHorizontal: S.md,
    paddingTop: S.sm,
    paddingBottom: S.sm,
  },
  backText: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 20,
    fontFamily: F.serif,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: S.lg,
  },
  num: {
    fontFamily: F.display,
    fontSize: 10,
    letterSpacing: 3,
    color: C.gold,
    marginBottom: S.sm,
  },
  name: {
    fontFamily: F.displayB,
    fontSize: 26,
    letterSpacing: 2,
    color: C.gold2,
    textAlign: 'center',
    marginBottom: S.md,
  },
  divider: {
    width: 32,
    height: 1,
    backgroundColor: 'rgba(201,168,76,0.3)',
    marginBottom: S.md,
  },
  key: {
    fontFamily: F.serifI,
    fontSize: 18,
    color: C.text,
    textAlign: 'center',
    lineHeight: 28,
    marginBottom: S.sm,
  },
  ref: {
    fontFamily: F.display,
    fontSize: 10,
    letterSpacing: 2,
    color: C.gold,
    opacity: 0.6,
  },

  rqWrap: {
    borderTopWidth: 0.5,
    borderTopColor: 'rgba(201,168,76,0.15)',
    paddingHorizontal: S.md,
    paddingVertical: S.lg,
  },
  rqLabel: {
    fontFamily: F.display,
    fontSize: 8,
    letterSpacing: 2.5,
    color: C.gold,
    textTransform: 'uppercase',
    marginBottom: S.sm,
  },
  rq: {
    fontFamily: F.serifI,
    fontSize: 15,
    color: C.textDim,
    lineHeight: 24,
  },
});
