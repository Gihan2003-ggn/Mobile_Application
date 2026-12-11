import { Text, View } from 'react-native';
import { useAuth } from '../../../context/AuthContext';
import { logout } from '../../../service/userService';
import { useAppSelector } from '../../../context/store';
import { Button, s } from '../../../components/ui';

export default function Profile() {
  const user = useAuth().user;
  const { favorites, watched, lists } = useAppSelector((st) => st.library);
  return (
    <View style={s.screen}>
      <Text style={s.title}>{user?.name}</Text>
      <Text style={s.text}>{user?.email}</Text>
      <Text style={s.muted}>Favorites: {favorites.length}</Text>
      <Text style={s.muted}>Watched: {watched.length}</Text>
      <Text style={s.muted}>Lists: {lists.length}</Text>
      <Button label="Log out" onPress={() => logout()} />
    </View>
  );
}
