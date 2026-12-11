import { useEffect } from 'react';
import { FlatList, ScrollView, Text, useWindowDimensions, View } from 'react-native';
import { Category } from '../../../DTO/movieDTO';
import { loadMovies, setCategory, useAppDispatch, useAppSelector } from '../../../context/store';
import { Chip, MovieCard, s } from '../../../components/ui';

const CATEGORIES: [Category, string][] = [
  ['trending', 'Trending'],
  ['now_playing', 'Now playing'],
  ['top_rated', 'Top rated'],
  ['upcoming', 'Upcoming'],
];

export default function Home() {
  const dispatch = useAppDispatch();
  const { category, movies, loading, error } = useAppSelector((st) => st.home);
  const { width } = useWindowDimensions();
  const cardWidth = (Math.min(width, 700) - 32 - 12) / 2;

  useEffect(() => { dispatch(loadMovies(category)); }, [dispatch, category]);

  return (
    <View style={s.screen}>
      <FlatList
        key="grid"
        data={movies}
        numColumns={2}
        keyExtractor={(m) => m.id}
        columnWrapperStyle={{ gap: 12 }}
        refreshing={loading}
        onRefresh={() => dispatch(loadMovies(category))}
        ListHeaderComponent={
          <View>
            <Text style={s.title}>Discover</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, marginBottom: 16 }}>
              {CATEGORIES.map(([key, label]) => (
                <Chip key={key} label={label} active={key === category} onPress={() => dispatch(setCategory(key))} />
              ))}
            </ScrollView>
          </View>
        }
        ListEmptyComponent={<Text style={s.muted}>{error || (loading ? 'Loading movies...' : 'Pull down to refresh.')}</Text>}
        renderItem={({ item }) => <MovieCard movie={item} width={cardWidth} />}
      />
    </View>
  );
}
