import { confirmDelete } from '../../../components/dialog';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { FlatList, Text, View } from 'react-native';
import { deleteList, updateList } from '../../../service/listService';
import { useAppSelector } from '../../../context/store';
import { Button, Input, MovieRow, s } from '../../../components/ui';

export default function ListScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const list = useAppSelector((st) => st.library.lists.find((l) => l.id === id));
  const [name, setName] = useState(list?.name ?? '');

  if (!list) return <View style={s.screen}><Text style={s.muted}>List not found.</Text></View>;

  const remove = () => confirmDelete(list.name, () => { router.back(); deleteList(list.id); });

  return (
    <View style={s.screen}>
      <Input value={name} onChangeText={setName} placeholder="List name" />
      <Button label="Save name" onPress={() => { if (name.trim()) updateList(list.id, { name: name.trim() }); }} />
      <Button label="Delete list" onPress={remove} />
      <FlatList
        data={list.movies}
        keyExtractor={(m) => m.id}
        ListEmptyComponent={<Text style={s.muted}>Add movies from the movie details screen.</Text>}
        renderItem={({ item }) => (
          <MovieRow movie={item}
            onRemove={() => updateList(list.id, { movies: list.movies.filter((m) => m.id !== item.id) })} />
        )}
      />
    </View>
  );
}
