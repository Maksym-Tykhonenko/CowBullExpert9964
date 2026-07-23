import React from 'react';
import {SafeAreaView, StatusBar, StyleSheet, Text, View} from 'react-native';
import {MainTab} from '../navigation/types';
import {colors} from '../theme/colors';
import {isCompact} from '../theme/metrics';
import {BottomTabs} from './BottomTabs';

type Props = {
  title: string;
  tab: MainTab;
  onTabChange: (tab: MainTab) => void;
  children: React.ReactNode;
};

export function ScreenLayout({title, tab, onTabChange, children}: Props) {
  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={colors.blue} />
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
      </View>
      <View style={styles.content}>{children}</View>
      <BottomTabs active={tab} onChange={onTabChange} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: colors.blue},
  header: {
    paddingHorizontal: 20,
    paddingTop: isCompact ? 8 : 13,
    paddingBottom: 10,
  },
  title: {
    fontSize: isCompact ? 22 : 25,
    fontWeight: '800',
    color: colors.white,
  },
  content: {flex: 1},
});
