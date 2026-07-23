import React from 'react';
import {Pressable, StyleSheet, Text} from 'react-native';
import {colors} from '../theme/colors';

type Props = {
  title: string;
  onPress: () => void;
  outline?: boolean;
  compact?: boolean;
};

export function AppButton({title, onPress, outline, compact}: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        styles.base,
        outline && styles.outline,
        compact && styles.compact,
        pressed && styles.pressed,
      ]}>
      <Text style={styles.label}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 57,
    borderRadius: 17,
    backgroundColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  outline: {
    backgroundColor: 'transparent',
    borderColor: colors.white,
    borderWidth: 2,
  },
  compact: {height: 40, marginTop: 0, paddingHorizontal: 18},
  pressed: {opacity: 0.78},
  label: {fontSize: 18, fontWeight: '800', color: colors.white},
});
