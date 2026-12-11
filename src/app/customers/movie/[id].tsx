import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, Text, View } from 'react-native';
import { Movie, MovieDetails } from '../../../DTO/movieDTO';
import { MovieList } from '../../../DTO/listDTO';
import { useAppSelector } from '../../../context/store';
import { details } from '../../../service/movieService';
import { toggleFavorite, toggleWatched } from '../../../service/favouriteService';
import { updateList } from '../../../service/listService';
import { Button, c, Icon, s } from '../../../components/ui';

// Only these fields are saved to Firestore.
const toMovie = (m: MovieDetails): Movie => ({
  id: m.id, title: m.title, poster: m.poster, year: m.year, rating: m.rating, overview: m.overview,
});

export default function MovieScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { favorites, watched, lists } = useAppSelector((st) => st.library);
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setMovie(null);
    setError('');
    details(id).then((m) => active && setMovie(m)).catch((e) => active && setError(e.message));
    return () => { active = false; };
  }, [id]);

  if (error) return <View style={s.screen}><Text style={s.muted}>{error}</Text></View>;
  if (!movie) return <ActivityIndicator style={s.screen} color={c.accent} />;

  const saved = toMovie(movie);
  const isFav = favorites.some((m) => m.id === movie.id);
  const isWatched = watched.some((m) => m.id === movie.id);

  const toggleInList = (l: MovieList) => {
    const has = l.movies.some((m) => m.id === movie.id);
    updateList(l.id, { movies: has ? l.movies.filter((m) => m.id !== movie.id) : [...l.movies, saved] });
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: c.bg }} contentContainerStyle={{ padding: 16 }}>
      {movie.backdrop || movie.poster ? (
        <Image
          source={{ uri: (movie.backdrop ?? movie.poster)! }}
          style={{ width: '100%', aspectRatio: 16 / 9, borderRadius: 12, backgroundColor: c.card, marginBottom: 16 }}
          resizeMode="cover"
        />
      ) : null}

      <View style={s.row}>
        <View style={s.flex}>
          <Text style={s.title}>{movie.title}</Text>
        </View>
        <Icon
          name={isFav ? 'heart' : 'heart-outline'}
          color={isFav ? c.danger : c.text}
          size={30}
          label="Favorite"
          onPress={() => toggleFavorite(saved, isFav)}
        />
      </View>

      {!!movie.tagline && <Text style={[s.muted, { fontStyle: 'italic' }]}>{movie.tagline}</Text>}
      <Text style={s.muted}>
        {[movie.year, movie.runtime ? `${movie.runtime} min` : '', `★ ${movie.rating.toFixed(1)}`].filter(Boolean).join('  ·  ')}
      </Text>
      {movie.genres.length > 0 && <Text style={[s.muted, { color: c.accent }]}>{movie.genres.join(' • ')}</Text>}

      <Text style={[s.text, { marginVertical: 12, lineHeight: 22 }]}>{movie.overview || 'No overview available.'}</Text>

      <Button
        label={isWatched ? '✓ Watched (tap to undo)' : 'Mark as watched'}
        onPress={() => toggleWatched(saved, isWatched)}
      />

      <Text style={[s.title, { fontSize: 20, marginTop: 20 }]}>Add to list</Text>
      {lists.length === 0 && <Text style={s.muted}>No lists yet. Create one in the Library tab.</Text>}
      {lists.map((l) => {
        const has = l.movies.some((m) => m.id === movie.id);
        return (
          <View key={l.id} style={s.row}>
            <Text style={[s.text, s.flex]}>{l.name}</Text>
            <Icon
              name={has ? 'checkmark-circle' : 'add-circle-outline'}
              color={has ? c.accent : c.text}
              size={28}
              label={has ? 'Remove from list' : 'Add to list'}
              onPress={() => toggleInList(l)}
            />
          </View>
        );
      })}
    </ScrollView>
  );
}
