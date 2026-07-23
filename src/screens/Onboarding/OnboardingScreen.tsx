import React, {useState} from 'react';
import {
  Image,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {AppButton} from '../../components/AppButton';
import {onboardingAssets} from '../../constants/assets';
import {colors} from '../../theme/colors';
import {isCompact} from '../../theme/metrics';

const pages = [
  [
    'Discover Cattle Breeds',
    'Meet remarkable dairy and beef breeds through practical, beautifully illustrated field guides.',
  ],
  [
    'Grow Better Farming Skills',
    'Explore clear guidance on feeding, shelter, herd health, pasture, calves and seasonal care.',
  ],
  [
    'Play, Learn & Earn',
    'Turn cattle knowledge into points with quick quizzes and a lively breed recognition challenge.',
  ],
  [
    'Collect Ranch Wallpapers',
    'Build your score and unlock a gallery inspired by iconic cattle and open countryside.',
  ],
];

export function OnboardingScreen({onComplete}: {onComplete: () => void}) {
  const [page, setPage] = useState(0);
  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={colors.blue} />
      <Pressable onPress={onComplete} style={styles.skip}>
        <Text style={styles.skipText}>Skip</Text>
      </Pressable>
      <View style={styles.content}>
        <View style={styles.hero}>
          <Image
            source={onboardingAssets[page]}
            style={styles.image}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.title}>{pages[page][0]}</Text>
        <Text style={styles.body}>{pages[page][1]}</Text>
        <View style={styles.dots}>
          {pages.map((_, index) => (
            <View
              key={index}
              style={[styles.dot, index === page && styles.activeDot]}
            />
          ))}
        </View>
      </View>
      <View style={styles.footer}>
        <AppButton
          title={page === 3 ? 'Get Started' : 'Next'}
          onPress={() => (page === 3 ? onComplete() : setPage(page + 1))}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: colors.blue},
  skip: {alignSelf: 'flex-end', marginRight: 22, marginTop: 8, padding: 8},
  skipText: {color: '#b8b9ef', fontSize: 15},
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  hero: {
    width: '100%',
    maxWidth: 350,
    height: isCompact ? 255 : 310,
    borderRadius: 28,
    backgroundColor: '#8881bb',
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  image: {width: '100%', height: '100%'},
  title: {
    fontSize: isCompact ? 26 : 29,
    fontWeight: '900',
    color: colors.white,
    textAlign: 'center',
    marginTop: 26,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: '#eeeafa',
    textAlign: 'center',
    marginTop: 14,
    maxWidth: 350,
  },
  dots: {flexDirection: 'row', gap: 9, marginTop: 25},
  dot: {width: 8, height: 8, borderRadius: 4, backgroundColor: colors.white},
  activeDot: {width: 30, backgroundColor: colors.gold},
  footer: {padding: 22, paddingBottom: 25},
});
