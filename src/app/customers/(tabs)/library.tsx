import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { createList } from '../../../service/listService';
import { toggleFavorite, toggleWatched } from '../../../service/favouriteService';
import { useAppSelector } from '../../../context/store';
import { Button, Chip, Input, MovieRow, s } from '../../../components/ui';

export default function Library() {
  const { favorites, watched, lists } = useAppSelector((st) => st.library);
  const [name, setName] = useState('');
  const [tab, setTab] = useState<'favorites' | 'watched'>('favorites');

  const data = tab === 'favorites' ? favorites : watched;
  const toggle = tab === 'favorites' ? toggleFavorite : toggleWatched;

  const create = () => {
    if (!name.trim()) return;
    createList(name.trim());
    setName('');
  };

  return (
    <View style={s.screen}>
      <FlatList
        data={data}
        keyExtractor={(m) => m.id}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View>
            <Text style={s.title}>My lists</Text>
            <Input placeholder="New list name (e.g. Weekend watch)" value={name} onChangeText={setName} />
            <Button label="Create list" onPress={create} />
            {lists.map((l) => (
              <Pressable key={l.id} style={s.row} onPress={() => router.push({ pathname: '/customers/list/[id]', params: { id: l.id } })}>
                <Text style={[s.text, s.flex]}>{l.name}</Text>
                <Text style={s.muted}>{l.movies.length} movies</Text>
              </Pressable>
            ))}
            <View style={{ flexDirection: 'row', gap: 8, marginTop: 20, marginBottom: 8 }}>
              <Chip label={`Favorites (${favorites.length})`} active={tab === 'favorites'} onPress={() => setTab('favorites')} />
              <Chip label={`Watched (${watched.length})`} active={tab === 'watched'} onPress={() => setTab('watched')} />
            </View>
          </View>
        }
        ListEmptyComponent={
          <Text style={s.muted}>
            {tab === 'favorites' ? 'Open a movie and tap the heart to save it.' : 'Open a movie and tap "Mark as watched".'}
          </Text>
        }
        renderItem={({ item }) => <MovieRow movie={item} onRemove={() => toggle(item, true)} />}
      />
    </View>
  );
}
