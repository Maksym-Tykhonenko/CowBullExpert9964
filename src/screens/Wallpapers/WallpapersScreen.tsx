import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {ScreenLayout} from '../../components/ScreenLayout';
import {breeds} from '../../data';
import {MainTab} from '../../navigation/types';
import {colors} from '../../theme/colors';

const wallpapers = [
  breeds[8],
  breeds[0],
  breeds[1],
  breeds[7],
  breeds[10],
  breeds[11],
];
const costs = [5, 8, 12, 16, 20, 25];
const titles = [
  'Misty Highland',
  'Angus at Dawn',
  'Hereford Horizon',
  'Brahman Summer',
  'Longhorn Country',
  'Swiss Meadow',
];

export function WallpapersScreen({
  tickets,
  unlocked,
  onUnlock,
  onTabChange,
}: {
  tickets: number;
  unlocked: Set<string>;
  onUnlock: (id: string, cost: number) => void;
  onTabChange: (tab: MainTab) => void;
}) {
  return (
    <ScreenLayout title="Wallpapers" tab="Wallpaper" onTabChange={onTabChange}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.pointsPanel}>
          <View style={styles.pointsTop}>
            <Text style={styles.label}>🎟 Your Tickets</Text>
            <Text style={styles.pointsCount}>{tickets}</Text>
          </View>
          <Text style={styles.helper}>
            Catch pictures in the game and exchange tickets for wallpapers.
          </Text>
        </View>
        {wallpapers.map((article, index) => {
          const isUnlocked = unlocked.has(article.id);
          const canBuy = tickets >= costs[index];
          return (
            <View style={styles.card} key={article.id}>
              <Image
                source={article.image}
                style={[styles.image, !isUnlocked && styles.lockedImage]}
              />
              {!isUnlocked && (
                <View style={styles.lock}>
                  <Text style={styles.lockIcon}>▢</Text>
                </View>
              )}
              <View style={styles.bottom}>
                <View>
                  <Text style={styles.title}>{titles[index]}</Text>
                  <Text
                    style={[
                      styles.badge,
                      isUnlocked ? styles.unlocked : styles.locked,
                    ]}>
                    {isUnlocked ? 'OWNED' : `${costs[index]} TICKETS`}
                  </Text>
                </View>
                {isUnlocked ? (
                  <Pressable
                    onPress={() =>
                      Share.share({
                        message: `Unlocked ${article.title} wallpaper in Cattle Compass`,
                      })
                    }
                    style={styles.save}>
                    <Text style={styles.saveText}>↓ Save</Text>
                  </Pressable>
                ) : (
                  <Pressable
                    disabled={!canBuy}
                    onPress={() => onUnlock(article.id, costs[index])}
                    style={[styles.save, !canBuy && styles.disabledBuy]}>
                    <Text style={styles.saveText}>🎟 Exchange</Text>
                  </Pressable>
                )}
              </View>
            </View>
          );
        })}
      </ScrollView>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  content: {padding: 20, paddingTop: 4, paddingBottom: 28},
  pointsPanel: {
    backgroundColor: colors.cream,
    borderRadius: 20,
    padding: 17,
    marginBottom: 20,
  },
  pointsTop: {flexDirection: 'row', justifyContent: 'space-between'},
  label: {fontSize: 15, fontWeight: '800', color: colors.ink},
  pointsCount: {color: colors.gold, fontWeight: '900'},
  helper: {color: colors.muted, fontSize: 12, marginTop: 10},
  card: {
    backgroundColor: colors.cream,
    borderRadius: 22,
    overflow: 'hidden',
    marginBottom: 18,
  },
  image: {width: '100%', height: 235, resizeMode: 'cover'},
  lockedImage: {opacity: 0.55},
  bottom: {padding: 16, flexDirection: 'row', alignItems: 'center'},
  title: {fontSize: 19, fontWeight: '800', color: colors.ink},
  badge: {fontSize: 11, fontWeight: '900', marginTop: 7},
  unlocked: {color: colors.lime},
  locked: {color: '#888'},
  lock: {
    position: 'absolute',
    top: 72,
    alignSelf: 'center',
    alignItems: 'center',
  },
  lockIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(45,50,50,.76)',
    color: colors.white,
    textAlign: 'center',
    paddingTop: 15,
    fontSize: 22,
  },
  save: {
    backgroundColor: colors.gold,
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 37,
    justifyContent: 'center',
    marginLeft: 'auto',
  },
  saveText: {color: colors.white, fontWeight: '800'},
  disabledBuy: {backgroundColor: '#a7a18e', opacity: 0.75},
});
