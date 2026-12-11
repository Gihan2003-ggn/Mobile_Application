import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text } from 'react-native';
import { notify } from '../components/dialog';
import { Button, Input, s } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { register } from '../service/userService';

export default function Register() {
  const { refresh } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!email.trim() || password.length < 6 || !name.trim())
      return notify('Check your details', 'Fill every field. Password needs 6 or more characters.');
    setBusy(true);
    try {
      await register(name.trim(), email.trim(), password);
      refresh();
    } catch (e: any) {
      notify('Registration failed', e.message);
      setBusy(false);
    }
  };

  return (
    <ScrollView style={s.screen} contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }} keyboardShouldPersistTaps="handled">
      <Text style={s.title}>Cinely</Text>
      <Input placeholder="Name" value={name} onChangeText={setName} />
      <Input placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <Input placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <Button label="Create account" onPress={submit} disabled={busy} />
      <Text style={[s.muted, { textAlign: 'center' }]} onPress={() => router.replace('/')}>
        Have an account? Log in
      </Text>
    </ScrollView>
  );
}
