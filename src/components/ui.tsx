import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { memo, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { Movie } from '../DTO/movieDTO';

import { c } from '../constants/theme';
export { c };

export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: c.bg, padding: 16 },
  title: { color: c.text, fontSize: 28, fontWeight: '800', marginBottom: 12 },
  text: { color: c.text, fontSize: 16 },
  muted: { color: c.muted, marginVertical: 4 },
  input: { backgroundColor: c.card, color: c.text, borderRadius: 10, padding: 14, marginBottom: 10 },
  button: { backgroundColor: c.accent, borderRadius: 24, padding: 14, alignItems: 'center', marginVertical: 6 },
  buttonText: { color: c.bg, fontWeight: '700' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8 },
  poster: { width: 56, height: 84, borderRadius: 6, backgroundColor: c.card },
  chip: { backgroundColor: c.card, borderRadius: 16, paddingHorizontal: 14, paddingVertical: 8 },
  chipActive: { backgroundColor: c.accent },
  flex: { flex: 1 },
});

export const Input = (p: TextInputProps) => (
  <TextInput placeholderTextColor={c.muted} style={s.input} {...p} />
);

export const Button = ({ label, onPress, disabled }: { label: string; onPress: () => void; disabled?: boolean }) => (
  <Pressable style={[s.button, disabled && { opacity: 0.5 }]} onPress={onPress} disabled={disabled}>
    <Text style={s.buttonText}>{label}</Text>
  </Pressable>
);

export const Icon = ({ name, onPress, label, size = 24, color = c.text }: {
  name: keyof typeof Ionicons.glyphMap; onPress: () => void; label: string; size?: number; color?: string;
}) => (
  <Pressable onPress={onPress} hitSlop={10} accessibilityLabel={label}>
    <Ionicons name={name} size={size} color={color} />
  </Pressable>
);

export const Chip = ({ label, active, onPress }: { label: string; active?: boolean; onPress: () => void }) => (
  <Pressable style={[s.chip, active && s.chipActive]} onPress={onPress}>
    <Text style={{ color: active ? c.bg : c.text, fontWeight: '600' }}>{label}</Text>
  </Pressable>
);

const open = (id: string) => router.push({ pathname: '/customers/movie/[id]', params: { id } });

const Poster = ({ uri, style, iconSize }: { uri: string | null; style: object; iconSize: number }) => {
  const [failed, setFailed] = useState(false);
  if (uri && !failed) return <Image source={{ uri }} style={style} onError={() => setFailed(true)} />;
  return (
    <View style={[style, { alignItems: 'center', justifyContent: 'center', backgroundColor: c.card }]}>
      <Ionicons name="film-outline" size={iconSize} color={c.accent} />
    </View>
  );
};

const Meta = ({ movie }: { movie: Movie }) => (
  <Text style={s.muted} numberOfLines={1}>
    {movie.year || 'Unknown year'}  ·  ★ {movie.rating.toFixed(1)}
  </Text>
);

/** Horizontal row used in search results, favorites and lists. */
export const MovieRow = memo(({ movie, onRemove }: { movie: Movie; onRemove?: () => void }) => (
  <Pressable style={s.row} onPress={() => open(movie.id)}>
    <Poster uri={movie.poster} style={s.poster} iconSize={26} />
    <View style={s.flex}>
      <Text style={s.text} numberOfLines={2}>{movie.title}</Text>
      <Meta movie={movie} />
    </View>
    {onRemove && <Icon name="close" label="Remove" onPress={onRemove} />}
  </Pressable>
));

/** Poster card used in the 2-column grid on Home. */
export const MovieCard = memo(({ movie, width }: { movie: Movie; width: number }) => (
  <Pressable style={{ width, marginBottom: 16 }} onPress={() => open(movie.id)}>
    <Poster uri={movie.poster} style={{ width, height: width * 1.5, borderRadius: 10 }} iconSize={40} />
    <Text style={[s.text, { marginTop: 6 }]} numberOfLines={1}>{movie.title}</Text>
    <Meta movie={movie} />
  </Pressable>
));
