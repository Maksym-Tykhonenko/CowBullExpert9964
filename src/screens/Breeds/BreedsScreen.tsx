import React, {useState} from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {ArticleCard} from '../../components/ArticleCard';
import {ScreenLayout} from '../../components/ScreenLayout';
import {Article, breeds} from '../../data';
import {MainTab} from '../../navigation/types';
import {colors} from '../../theme/colors';

type Filter = 'All' | 'Dairy' | 'Beef';
type Props = {
  favorites: Set<string>;
  onToggleFavorite: (id: string) => void;
  onOpenArticle: (article: Article) => void;
  onTabChange: (tab: MainTab) => void;
};

export function BreedsScreen({
  favorites,
  onToggleFavorite,
  onOpenArticle,
  onTabChange,
}: Props) {
  const [filter, setFilter] = useState<Filter>('All');
  const articles =
    filter === 'All'
      ? breeds
      : breeds.filter(article => article.category === filter);
  return (
    <ScreenLayout title="Cattle Breeds" tab="Breeds" onTabChange={onTabChange}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.filters}>
          {(['All', 'Dairy', 'Beef'] as const).map(item => (
            <Pressable
              key={item}
              onPress={() => setFilter(item)}
              style={[styles.filter, filter === item && styles.active]}>
              <Text
                style={[styles.label, filter === item && styles.activeLabel]}>
                {item}
              </Text>
            </Pressable>
          ))}
        </View>
        {articles.map(article => (
          <ArticleCard
            key={article.id}
            article={article}
            favorite={favorites.has(article.id)}
            onFavorite={() => onToggleFavorite(article.id)}
            onRead={() => onOpenArticle(article)}
          />
        ))}
      </ScrollView>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  content: {padding: 20, paddingTop: 4, paddingBottom: 28},
  filters: {flexDirection: 'row', gap: 9, marginBottom: 14},
  filter: {
    height: 38,
    paddingHorizontal: 22,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  active: {backgroundColor: colors.gold, borderColor: colors.gold},
  label: {color: colors.white, fontWeight: '600'},
  activeLabel: {color: colors.ink},
});
