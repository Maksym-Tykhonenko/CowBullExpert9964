import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {MainTab} from '../navigation/types';
import {colors} from '../theme/colors';
import {isCompact} from '../theme/metrics';

const tabs: {key: MainTab; icon: string; label: string}[] = [
  {key: 'Breeds', icon: '▤', label: 'Breeds'},
  {key: 'Care', icon: '♧', label: 'Care'},
  {key: 'Feed', icon: '▦', label: 'Feed'},
  {key: 'Quiz', icon: '?', label: 'Quiz'},
  {key: 'Game', icon: '◎', label: 'Game'},
  {key: 'Wallpaper', icon: '▧', label: 'Gallery'},
];

export function BottomTabs({
  active,
  onChange,
}: {
  active: MainTab;
  onChange: (tab: MainTab) => void;
}) {
  return (
    <View style={styles.root}>
      {tabs.map(tab => (
        <Pressable
          key={tab.key}
          style={styles.item}
          onPress={() => onChange(tab.key)}>
          <Text style={[styles.icon, active === tab.key && styles.active]}>
            {tab.icon}
          </Text>
          <Text
            numberOfLines={1}
            style={[styles.label, active === tab.key && styles.active]}>
            {tab.label}
          </Text>
          {active === tab.key && <View style={styles.dot} />}
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    height: 72,
    backgroundColor: colors.blue,
    borderTopWidth: 1,
    borderTopColor: colors.blueSoft,
    flexDirection: 'row',
    paddingHorizontal: 3,
    paddingTop: 7,
  },
  item: {flex: 1, alignItems: 'center'},
  icon: {fontSize: 23, color: '#9aacf5', lineHeight: 27},
  label: {fontSize: isCompact ? 8 : 9, color: '#9aacf5', marginTop: 1},
  active: {color: '#ffc62e', fontWeight: '800'},
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#ffc62e',
    marginTop: 3,
  },
});
