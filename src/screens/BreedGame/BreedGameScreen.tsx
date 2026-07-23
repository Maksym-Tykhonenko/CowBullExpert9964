import React, {useEffect, useRef, useState} from 'react';
import {
  Animated,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {AppButton} from '../../components/AppButton';
import {ScreenLayout} from '../../components/ScreenLayout';
import {characterAssets} from '../../constants/assets';
import {Article, breeds} from '../../data';
import {MainTab} from '../../navigation/types';
import {colors} from '../../theme/colors';
import {isCompact} from '../../theme/metrics';

type Stage = 'intro' | 'playing' | 'complete';

const LEVELS = 20;
const LEVEL_SECONDS = 30;
const lanes = ['flex-start', 'center', 'flex-end'] as const;

function randomBreed(previousId?: string) {
  const available = previousId
    ? breeds.filter(breed => breed.id !== previousId)
    : breeds;
  return available[Math.floor(Math.random() * available.length)];
}

function fallDuration(level: number) {
  return Math.max(950, 2850 - (level - 1) * 100);
}

export function BreedGameScreen({
  onTabChange,
  onTicket,
}: {
  onTabChange: (tab: MainTab) => void;
  onTicket: () => void;
}) {
  const [stage, setStage] = useState<Stage>('intro');
  const [level, setLevel] = useState(1);
  const [timeLeft, setTimeLeft] = useState(LEVEL_SECONDS);
  const [caught, setCaught] = useState(0);
  const [breed, setBreed] = useState<Article>(() => randomBreed());
  const [lane, setLane] = useState(1);
  const [spawn, setSpawn] = useState(0);
  const [showTicket, setShowTicket] = useState(false);
  const fall = useRef(new Animated.Value(-110)).current;
  const animationRef = useRef<Animated.CompositeAnimation | null>(null);
  const feedbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tapLocked = useRef(false);

  const nextPicture = () => {
    setBreed(current => randomBreed(current.id));
    setLane(Math.floor(Math.random() * lanes.length));
    setShowTicket(false);
    tapLocked.current = false;
    setSpawn(value => value + 1);
  };

  useEffect(() => {
    if (stage !== 'playing' || showTicket) {
      return;
    }

    tapLocked.current = false;
    fall.setValue(-110);
    const animation = Animated.timing(fall, {
      toValue: isCompact ? 315 : 420,
      duration: fallDuration(level),
      useNativeDriver: true,
    });
    animationRef.current = animation;
    animation.start(({finished}) => {
      if (finished) {
        nextPicture();
      }
    });

    return () => animation.stop();
  }, [fall, level, showTicket, spawn, stage]);

  useEffect(() => {
    if (stage !== 'playing') {
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(current => {
        if (current > 1) {
          return current - 1;
        }
        if (level === LEVELS) {
          animationRef.current?.stop();
          setStage('complete');
          return 0;
        }
        setLevel(currentLevel => currentLevel + 1);
        return LEVEL_SECONDS;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [level, stage]);

  useEffect(
    () => () => {
      animationRef.current?.stop();
      if (feedbackTimer.current) {
        clearTimeout(feedbackTimer.current);
      }
    },
    [],
  );

  const start = () => {
    if (feedbackTimer.current) {
      clearTimeout(feedbackTimer.current);
    }
    animationRef.current?.stop();
    setLevel(1);
    setTimeLeft(LEVEL_SECONDS);
    setCaught(0);
    setBreed(randomBreed());
    setLane(1);
    setShowTicket(false);
    tapLocked.current = false;
    setSpawn(value => value + 1);
    setStage('playing');
  };

  const catchPicture = () => {
    if (tapLocked.current || showTicket) {
      return;
    }
    tapLocked.current = true;
    animationRef.current?.stop();
    setCaught(value => value + 1);
    onTicket();
    setShowTicket(true);
    feedbackTimer.current = setTimeout(nextPicture, 380);
  };

  if (stage === 'intro') {
    return (
      <ScreenLayout title="Ticket Tap Game" tab="Game" onTabChange={onTabChange}>
        <ScrollView contentContainerStyle={styles.content}>
          <Image
            source={characterAssets.game}
            style={styles.hero}
            resizeMode="contain"
          />
          <Text style={styles.intro}>
            Catch every falling cattle picture. Each picture gives you one
            ticket to spend in the Gallery.
          </Text>
          <View style={styles.panel}>
            <Text style={styles.howTitle}>HOW TO PLAY</Text>
            <Text style={styles.howRow}>👆 Tap any falling picture</Text>
            <Text style={styles.howRow}>🎟 One catch = one ticket</Text>
            <Text style={styles.howRow}>⏱ 20 levels, 30 seconds each</Text>
            <Text style={styles.howRow}>⚡ Every level moves faster</Text>
          </View>
          <AppButton title="Start Game" onPress={start} />
        </ScrollView>
      </ScreenLayout>
    );
  }

  if (stage === 'complete') {
    return (
      <ScreenLayout title="All Levels Complete!" tab="Game" onTabChange={onTabChange}>
        <ScrollView contentContainerStyle={styles.content}>
          <Image
            source={characterAssets.gameComplete}
            style={styles.completeHero}
            resizeMode="contain"
          />
          <View style={styles.scorePanel}>
            <Text style={styles.scoreLabel}>TICKETS CAUGHT</Text>
            <Text style={styles.score}>🎟 {caught}</Text>
            <Text style={styles.gold}>Spend them on pictures in Gallery</Text>
          </View>
          <AppButton title="Play Again" onPress={start} />
          <Pressable
            onPress={() => onTabChange('Wallpaper')}
            style={styles.galleryButton}>
            <Text style={styles.galleryButtonText}>Open Gallery</Text>
          </Pressable>
        </ScrollView>
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout title="Catch the pictures" tab="Game" onTabChange={onTabChange}>
      <View style={styles.field}>
        <View style={styles.gameHeader}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>LEVEL</Text>
            <Text style={styles.statValue}>{level} / {LEVELS}</Text>
          </View>
          <View style={styles.timerCard}>
            <Text style={styles.timer}>⏱ {timeLeft}s</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>TICKETS</Text>
            <Text style={styles.statValue}>🎟 {caught}</Text>
          </View>
        </View>

        <View style={styles.playArea}>
          <Animated.View
            key={spawn}
            style={[
              styles.falling,
              {alignSelf: lanes[lane], transform: [{translateY: fall}]},
            ]}>
            {showTicket ? (
              <View style={styles.ticketFeedback}>
                <Text style={styles.ticketFeedbackText}>+1</Text>
                <Text style={styles.ticketFeedbackLabel}>TICKET</Text>
              </View>
            ) : (
              <Pressable onPress={catchPicture} style={styles.circle}>
                <Image source={breed.image} style={styles.cow} />
              </Pressable>
            )}
          </Animated.View>
        </View>

        <Text style={styles.tip}>
          Speed {level} / {LEVELS} • Tap every picture
        </Text>
      </View>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  content: {paddingHorizontal: 28, paddingBottom: 30},
  hero: {
    height: 255,
    width: '78%',
    alignSelf: 'center',
    backgroundColor: colors.cream,
    borderRadius: 24,
  },
  completeHero: {
    height: 225,
    width: '74%',
    alignSelf: 'center',
    backgroundColor: colors.cream,
    borderRadius: 24,
  },
  intro: {
    fontSize: 15.5,
    lineHeight: 23,
    color: colors.white,
    textAlign: 'center',
    marginVertical: 22,
  },
  panel: {backgroundColor: colors.cream, borderRadius: 23, padding: 16},
  howTitle: {fontWeight: '900', color: colors.ink, marginBottom: 7},
  howRow: {fontSize: 14, color: colors.muted, paddingVertical: 8},
  scorePanel: {
    backgroundColor: colors.green,
    borderRadius: 24,
    alignItems: 'center',
    padding: 28,
    marginTop: 20,
  },
  scoreLabel: {color: '#d6dfda', fontWeight: '800', letterSpacing: 1},
  score: {fontSize: 54, fontWeight: '900', color: colors.white, marginVertical: 8},
  gold: {fontWeight: '700', color: colors.gold},
  galleryButton: {
    height: 55,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
  },
  galleryButtonText: {color: colors.gold, fontSize: 17, fontWeight: '800'},
  field: {flex: 1, paddingHorizontal: 22, paddingBottom: 18},
  gameHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'stretch',
    gap: 8,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#363bc5',
    borderRadius: 14,
    paddingVertical: 9,
    alignItems: 'center',
  },
  statLabel: {fontSize: 9, color: '#abb0ff', fontWeight: '800'},
  statValue: {fontSize: 14, color: colors.white, fontWeight: '900', marginTop: 3},
  timerCard: {
    backgroundColor: colors.gold,
    borderRadius: 14,
    minWidth: 84,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timer: {color: colors.white, fontSize: 17, fontWeight: '900'},
  playArea: {flex: 1, marginTop: 8, overflow: 'hidden'},
  falling: {marginHorizontal: 5},
  circle: {
    width: isCompact ? 92 : 110,
    height: isCompact ? 92 : 110,
    borderRadius: 60,
    overflow: 'hidden',
    borderWidth: 4,
    borderColor: colors.gold,
    backgroundColor: colors.cream,
  },
  cow: {width: '100%', height: '100%', resizeMode: 'cover'},
  ticketFeedback: {
    width: isCompact ? 92 : 110,
    height: isCompact ? 92 : 110,
    borderRadius: 60,
    backgroundColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: colors.white,
  },
  ticketFeedbackText: {fontSize: 32, color: colors.white, fontWeight: '900'},
  ticketFeedbackLabel: {fontSize: 10, color: colors.white, fontWeight: '900'},
  tip: {
    alignSelf: 'center',
    backgroundColor: 'rgba(255,255,255,.12)',
    color: '#c1b3dc',
    paddingHorizontal: 20,
    paddingVertical: 9,
    borderRadius: 16,
  },
});
