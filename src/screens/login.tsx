import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text } from 'react-native';
import { notify } from '../components/dialog';
import { Button, Input, s } from '../components/ui';
import { login } from '../service/userService';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!email.trim() || password.length < 6)
      return notify('Check your details', 'Fill every field. Password needs 6 or more characters.');
    setBusy(true);
    try {
      await login(email.trim(), password);
    } catch (e: any) {
      notify('Login failed', e.message);
      setBusy(false);
    }
  };

  return (
    <ScrollView style={s.screen} contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }} keyboardShouldPersistTaps="handled">
      <Text style={s.title}>Cinely</Text>
      <Input placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
      <Input placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <Button label="Log in" onPress={submit} disabled={busy} />
      <Text style={[s.muted, { textAlign: 'center' }]} onPress={() => router.replace('/register')}>
        New here? Create an account
      </Text>
    </ScrollView>
  );
}
