import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStack } from '../constants/types';
import { C, F, S } from '../constants/theme';

type Props = {
  navigation: NativeStackNavigationProp<RootStack, 'Cover'>;
};

export default function CoverScreen({ navigation }: Props) {
  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          {/* Logo */}
          <Text style={styles.logo}>UNVEILED</Text>

          {/* Verse 1 — Sprüche 25:2 */}
          <View style={styles.block}>
            <Text style={styles.verse}>
              „Das Alte Testament ist voll von verborgenen Botschaften — es ist Gottes Ehre, eine Sache zu verbergen; aber der Könige Ehre, eine Sache zu erforschen."
            </Text>
            <Text style={styles.ref}>Sprüche 25:2</Text>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Verse 2 — Lukas 24:45 */}
          <View style={styles.block}>
            <Text style={styles.verse}>
              „Da öffnete er ihnen das Verständnis, damit sie die Schriften verstanden."
            </Text>
            <Text style={styles.ref}>Lukas 24:45</Text>
            <Text style={styles.explanation}>
              Jesus bringt Licht ins Dunkle — er öffnet, was verschlossen war, und offenbart, was die Schriften von Anfang an meinten.
            </Text>
          </View>

          {/* CTA */}
          <TouchableOpacity
            style={styles.btn}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Selector')}
          >
            <Text style={styles.btnText}>
              Understand how Jesus communicates
            </Text>
            <Text style={styles.btnSub}>11 Bildstränge entdecken →</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: C.bg,
  },
  safe: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: S.lg,
    paddingTop: S.xl + S.md,
    paddingBottom: S.lg,
  },

  logo: {
    fontFamily: F.display,
    fontSize: 13,
    letterSpacing: 8,
    color: 'rgba(201,168,76,0.5)',
    textAlign: 'center',
    marginBottom: S.xl + S.lg,
  },

  block: {
    marginBottom: S.lg,
  },
  verse: {
    fontFamily: F.serifI,
    fontSize: 16,
    color: C.text,
    lineHeight: 26,
    marginBottom: 10,
  },
  ref: {
    fontFamily: F.display,
    fontSize: 9,
    letterSpacing: 2,
    color: 'rgba(201,168,76,0.55)',
  },
  explanation: {
    fontFamily: F.serifI,
    fontSize: 13,
    color: C.textDim,
    lineHeight: 22,
    marginTop: 14,
  },

  divider: {
    width: 24,
    height: 1,
    backgroundColor: 'rgba(201,168,76,0.2)',
    marginBottom: S.lg,
  },

  btn: {
    borderWidth: 0.5,
    borderColor: 'rgba(201,168,76,0.5)',
    paddingVertical: 18,
    paddingHorizontal: S.md,
    alignItems: 'center',
    marginTop: S.xl,
  },
  btnText: {
    fontFamily: F.display,
    fontSize: 10,
    letterSpacing: 2,
    color: C.gold2,
    textAlign: 'center',
    marginBottom: 6,
    lineHeight: 16,
  },
  btnSub: {
    fontFamily: F.serifI,
    fontSize: 11,
    color: 'rgba(201,168,76,0.45)',
  },
});
