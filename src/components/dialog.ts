import { Alert, Platform } from 'react-native';

export const notify = (title: string, message: string) =>
  Platform.OS === 'web' ? window.alert(`${title}\n${message}`) : Alert.alert(title, message);

export const safe = (p: Promise<unknown>) => { p.catch((e) => notify('Could not save', e.message)); };

export const confirmDelete = (name: string, onYes: () => void) => {
  if (Platform.OS === 'web') {
    if (window.confirm(`Delete ${name}?`)) onYes();
    return;
  }
  Alert.alert('Delete list?', name, [{ text: 'Cancel', style: 'cancel' }, { text: 'Delete', style: 'destructive', onPress: onYes }]);
};
