import React, {useMemo, useState} from 'react';
import {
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
import {questions} from '../../data';
import {MainTab} from '../../navigation/types';
import {colors} from '../../theme/colors';

type Stage = 'intro' | 'playing' | 'complete';
export function QuizScreen({
  onTabChange,
  onPoints,
}: {
  onTabChange: (tab: MainTab) => void;
  onPoints: (points: number) => void;
}) {
  const [length, setLength] = useState(5);
  const [stage, setStage] = useState<Stage>('intro');
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const pool = useMemo(() => questions.slice(0, length), [length]);
  const reset = () => {
    setStage('intro');
    setIndex(0);
    setPicked(null);
    setScore(0);
  };
  const answer = (option: number) => {
    if (picked !== null) return;
    setPicked(option);
    const nextScore = score + (option === pool[index].answer ? 1 : 0);
    if (option === pool[index].answer) setScore(nextScore);
    setTimeout(() => {
      if (index === length - 1) {
        onPoints(nextScore * 10);
        setStage('complete');
      } else {
        setIndex(value => value + 1);
        setPicked(null);
      }
    }, 850);
  };
  if (stage === 'intro')
    return (
      <ScreenLayout title="Knowledge Quiz" tab="Quiz" onTabChange={onTabChange}>
        <ScrollView contentContainerStyle={styles.content}>
          <Image
            source={characterAssets.quiz}
            style={styles.hero}
            resizeMode="contain"
          />
          <Text style={styles.intro}>
            Test your knowledge of cattle breeds, care and farming practices.
            Every correct answer builds your ranch score.
          </Text>
          <Text style={styles.whiteLabel}>Select number of questions:</Text>
          <View style={styles.lengths}>
            {[5, 10].map(value => (
              <Pressable
                key={value}
                onPress={() => setLength(value)}
                style={[styles.length, length === value && styles.selected]}>
                <Text
                  style={[
                    styles.lengthNumber,
                    length === value && styles.selectedText,
                  ]}>
                  {value}
                </Text>
                <Text
                  style={[
                    styles.lengthCaption,
                    length === value && styles.selectedText,
                  ]}>
                  Questions
                </Text>
              </Pressable>
            ))}
          </View>
          <AppButton title="Start Quiz" onPress={() => setStage('playing')} />
        </ScrollView>
      </ScreenLayout>
    );
  if (stage === 'complete')
    return (
      <ScreenLayout title="Quiz Complete!" tab="Quiz" onTabChange={onTabChange}>
        <ScrollView contentContainerStyle={styles.content}>
          <Image
            source={characterAssets.quizComplete}
            style={styles.completeHero}
            resizeMode="contain"
          />
          <View style={styles.scorePanel}>
            <Text style={styles.scoreLabel}>YOUR SCORE</Text>
            <Text style={styles.score}>
              {score}
              <Text style={styles.scoreOf}> / {length}</Text>
            </Text>
            <Text style={styles.gold}>
              {score >= length * 0.7 ? 'Excellent work!' : 'Keep learning!'}
            </Text>
          </View>
          <View style={styles.points}>
            <Text style={styles.pointsText}>★ +{score * 10} Points Earned</Text>
          </View>
          <AppButton title="Play Again" onPress={reset} />
        </ScrollView>
      </ScreenLayout>
    );
  const question = pool[index];
  return (
    <ScreenLayout title="Knowledge Quiz" tab="Quiz" onTabChange={onTabChange}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.counter}>
          {index + 1} / {length}
        </Text>
        <View style={styles.progress}>
          <View
            style={[
              styles.progressFill,
              {width: `${((index + 1) / length) * 100}%`},
            ]}
          />
        </View>
        <View style={styles.questionPanel}>
          <Text style={styles.questionNumber}>QUESTION {index + 1}</Text>
          <Text style={styles.question}>{question.question}</Text>
        </View>
        {question.options.map((option, optionIndex) => {
          const correct = optionIndex === question.answer;
          const chosen = optionIndex === picked;
          return (
            <Pressable
              key={option}
              onPress={() => answer(optionIndex)}
              style={[
                styles.answer,
                picked !== null && correct && styles.correct,
                chosen && !correct && styles.wrong,
              ]}>
              <Text
                style={[
                  styles.answerText,
                  picked !== null && correct && styles.correctText,
                  chosen && !correct && styles.wrongText,
                ]}>
                {option}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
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
    height: 210,
    width: '70%',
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
  whiteLabel: {fontWeight: '700', color: colors.white, marginBottom: 12},
  lengths: {flexDirection: 'row', gap: 8},
  length: {
    flex: 1,
    backgroundColor: colors.cream,
    borderRadius: 14,
    alignItems: 'center',
    padding: 10,
  },
  selected: {backgroundColor: colors.green},
  selectedText: {color: colors.white},
  lengthNumber: {fontSize: 20, fontWeight: '900', color: colors.ink},
  lengthCaption: {fontSize: 11, color: colors.muted},
  counter: {
    alignSelf: 'flex-end',
    backgroundColor: colors.cream,
    borderRadius: 17,
    paddingHorizontal: 15,
    paddingVertical: 8,
    color: colors.ink,
    fontWeight: '700',
  },
  progress: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.cream,
    marginTop: 20,
    overflow: 'hidden',
  },
  progressFill: {height: '100%', backgroundColor: colors.gold},
  questionPanel: {
    backgroundColor: colors.green,
    borderRadius: 22,
    padding: 20,
    marginVertical: 20,
  },
  questionNumber: {
    color: colors.gold,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
  },
  question: {
    fontSize: 20,
    lineHeight: 27,
    fontWeight: '800',
    color: colors.white,
    marginTop: 14,
  },
  answer: {
    minHeight: 58,
    borderRadius: 16,
    backgroundColor: colors.cream,
    marginBottom: 12,
    paddingHorizontal: 18,
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  answerText: {fontSize: 16, fontWeight: '700', color: colors.ink},
  correct: {backgroundColor: '#2b4977', borderColor: colors.lime},
  wrong: {backgroundColor: '#66306f', borderColor: colors.red},
  correctText: {color: colors.lime},
  wrongText: {color: colors.red},
  scorePanel: {
    backgroundColor: colors.green,
    borderRadius: 24,
    alignItems: 'center',
    padding: 28,
    marginTop: 20,
  },
  scoreLabel: {color: '#d6dfda'},
  score: {fontSize: 70, fontWeight: '900', color: colors.white},
  scoreOf: {fontSize: 28, color: '#cbd5d1'},
  gold: {fontWeight: '700', color: colors.gold},
  points: {
    height: 56,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.gold,
    justifyContent: 'center',
    marginTop: 20,
  },
  pointsText: {color: colors.gold, textAlign: 'center', fontWeight: '800'},
});
