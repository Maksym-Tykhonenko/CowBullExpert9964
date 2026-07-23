import React, {useRef, useState} from 'react';
import {
  Image,
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {AppButton} from '../../components/AppButton';
import {ScreenLayout} from '../../components/ScreenLayout';
import {characterAssets} from '../../constants/assets';
import {MainTab} from '../../navigation/types';
import {colors} from '../../theme/colors';
import {isCompact} from '../../theme/metrics';

const gradientBands = Array.from({length: 36}, (_, index) => {
  const progress = index / 35;
  const start = [16, 22, 174];
  const end = [118, 32, 156];
  const channels = start.map((value, channel) =>
    Math.round(value + (end[channel] - value) * progress),
  );
  return `rgb(${channels.join(', ')})`;
});

function ScreenGradient() {
  return (
    <View pointerEvents="none" style={styles.gradient}>
      {gradientBands.map(color => (
        <View key={color} style={[styles.gradientBand, {backgroundColor: color}]} />
      ))}
    </View>
  );
}

function ChoiceGroup({
  label,
  values,
  value,
  onChange,
}: {
  label: string;
  values: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <View style={styles.group}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.choices}>
        {values.map(item => (
          <Pressable
            key={item}
            onPress={() => onChange(item)}
            style={[styles.choice, value === item && styles.activeChoice]}>
            <Text
              style={[
                styles.choiceText,
                value === item && styles.activeChoiceText,
              ]}>
              {item}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export function FeedCalculatorScreen({
  onTabChange,
}: {
  onTabChange: (tab: MainTab) => void;
}) {
  const scrollRef = useRef<ScrollView>(null);
  const [weight, setWeight] = useState('');
  const [animal, setAnimal] = useState('Calf');
  const [purpose, setPurpose] = useState('Dairy');
  const [result, setResult] = useState<{
    roughage: number;
    feed: number;
    water: number;
  } | null>(null);
  const calculate = () => {
    Keyboard.dismiss();
    const value = Math.max(0, Number(weight) || 0);
    const factor = animal === 'Calf' ? 0.025 : animal === 'Bull' ? 0.03 : 0.028;
    setResult({
      roughage: Math.round(value * factor),
      feed: Math.round(value * factor * (purpose === 'Dairy' ? 1.5 : 1.35)),
      water: Math.round(value * (animal === 'Calf' ? 0.1 : 0.12)),
    });
    requestAnimationFrame(() => scrollRef.current?.scrollToEnd({animated: true}));
  };
  return (
    <ScreenLayout title="Feed Calculator" tab="Feed" onTabChange={onTabChange}>
      <View style={styles.screen}>
        <ScreenGradient />
        <ScrollView
          ref={scrollRef}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}>
          <Image
            source={characterAssets.feed}
            style={styles.hero}
            resizeMode="contain"
          />
          <View style={styles.panel}>
            <Text style={styles.label}>Weight (kg)</Text>
            <TextInput
              value={weight}
              onChangeText={setWeight}
              placeholder="Enter weight"
              placeholderTextColor="#8a877f"
              keyboardType="decimal-pad"
              returnKeyType="done"
              onSubmitEditing={calculate}
              style={styles.input}
            />
            <ChoiceGroup
              label="Animal Type"
              values={['Calf', 'Cow', 'Bull']}
              value={animal}
              onChange={setAnimal}
            />
            <ChoiceGroup
              label="Purpose"
              values={['Dairy', 'Beef']}
              value={purpose}
              onChange={setPurpose}
            />
          </View>
          <AppButton title="Calculate" onPress={calculate} />
          {result && (
            <View style={styles.results}>
              {[
                ['🌿  Daily Roughage', `${result.roughage} kg/day`],
                ['🌾  Total Feed', `${result.feed} kg/day`],
                ['💧  Water Intake', `${result.water} L/day`],
              ].map((row, index) => (
                <View
                  key={row[0]}
                  style={[
                    styles.resultRow,
                    index === 2 && styles.lastResultRow,
                  ]}>
                  <Text style={styles.resultLabel}>{row[0]}</Text>
                  <Text style={styles.resultValue}>{row[1]}</Text>
                </View>
              ))}
            </View>
          )}
          {!result && (
            <Text style={styles.disclaimer}>
              Values are approximate and intended for educational purposes.
            </Text>
          )}
        </ScrollView>
      </View>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  screen: {flex: 1},
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  gradientBand: {flex: 1},
  content: {
    flexGrow: 1,
    paddingHorizontal: isCompact ? 20 : 28,
    paddingBottom: 18,
  },
  hero: {
    height: isCompact ? 215 : 254,
    width: '90%',
    alignSelf: 'center',
    backgroundColor: colors.cream,
    borderRadius: 24,
    marginTop: 10,
  },
  panel: {
    backgroundColor: colors.cream,
    borderRadius: 23,
    padding: 16,
    marginTop: 20,
  },
  label: {fontSize: 15, fontWeight: '800', color: colors.ink},
  input: {
    height: 46,
    borderWidth: 1,
    borderColor: '#aeb59e',
    backgroundColor: colors.white,
    borderRadius: 13,
    paddingHorizontal: 15,
    color: colors.ink,
    marginTop: 7,
  },
  group: {marginTop: 16},
  choices: {flexDirection: 'row', gap: 8, marginTop: 7},
  choice: {
    flex: 1,
    height: 42,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#aeb59e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeChoice: {backgroundColor: colors.green, borderColor: colors.green},
  choiceText: {fontWeight: '700', color: colors.ink},
  activeChoiceText: {color: colors.white},
  results: {
    backgroundColor: colors.cream,
    borderRadius: 20,
    paddingHorizontal: 16,
    marginTop: 20,
  },
  resultRow: {
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#bbb6a5',
  },
  lastResultRow: {borderBottomWidth: 0},
  resultLabel: {flex: 1, color: colors.muted},
  resultValue: {fontSize: 19, fontWeight: '900', color: colors.ink},
  disclaimer: {
    fontSize: 11,
    color: '#cac7e4',
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 16,
  },
});
