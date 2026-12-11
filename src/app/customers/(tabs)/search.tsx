import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Text, View } from 'react-native';
import { Movie } from '../../../DTO/movieDTO';
import { search } from '../../../service/movieService';
import { c, Input, MovieRow, s } from '../../../components/ui';

const HINT = 'Search by movie title.';

export default function Search() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(HINT);

  useEffect(() => {
    let active = true;
    setMovies([]);
    setLoading(false);
    setMessage(HINT);

    if (!query.trim()) return;

    // debounce: wait 600ms after the user stops typing
    const timer = setTimeout(async () => {
      setLoading(true);
      setMessage('');
      try {
        const results = await search(query.trim());
        if (!active) return;
        setMovies(results);
        if (!results.length) setMessage('No movies found. Try another title.');
      } catch (e: any) {
        if (active) setMessage(e.message);
      }
      if (active) setLoading(false);
    }, 600);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query]);

  return (
    <View style={s.screen}>
      <Input placeholder="Movie title" value={query} onChangeText={setQuery} />
      {loading && <ActivityIndicator color={c.accent} />}
      <FlatList
        data={movies}
        keyExtractor={(m) => m.id}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<Text style={s.muted}>{message}</Text>}
        renderItem={({ item }) => <MovieRow movie={item} />}
      />
    </View>
  );
}
