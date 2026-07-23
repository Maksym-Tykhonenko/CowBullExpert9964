import React from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import {ArticleCard} from '../../components/ArticleCard';
import {ScreenLayout} from '../../components/ScreenLayout';
import {Article, care} from '../../data';
import {MainTab} from '../../navigation/types';

type Props = {
  favorites: Set<string>;
  onToggleFavorite: (id: string) => void;
  onOpenArticle: (article: Article) => void;
  onTabChange: (tab: MainTab) => void;
};

export function CareScreen({
  favorites,
  onToggleFavorite,
  onOpenArticle,
  onTabChange,
}: Props) {
  return (
    <ScreenLayout title="Cattle Care" tab="Care" onTabChange={onTabChange}>
      <ScrollView contentContainerStyle={styles.content}>
        {care.map(article => (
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
});
