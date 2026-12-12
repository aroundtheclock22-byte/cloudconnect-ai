import { Ionicons } from '@expo/vector-icons';
import { ReactNode, useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { api } from '../lib/api';
import { initials, useTheme } from '../theme';

/** Loads a list endpoint (plain array or `{ data }`), with pull-to-refresh state and the last error. */
export function useList<T>(path: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const load = useCallback(async () => {
    setLoading(true);
    try { const r = await api(path); setData(Array.isArray(r) ? r : r?.data ?? []); setError(null); }
    catch (e) { setError((e as Error).message); }
    finally { setLoading(false); }
  }, [path]);
  useEffect(() => { load(); }, [load]);
  return { data, loading, error, load };
}

export function Avatar({ name, size = 40, color }: { name: string; size?: number; color?: string }) {
  const t = useTheme();
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color ?? t.input, alignItems: 'center', justifyContent: 'center' }}>
      {/^[\s(+\d]/.test(name) || !name.trim()
        ? <Ionicons name="person" size={size * 0.5} color={color ? '#fff' : t.sub} />
        : <Text style={{ color: color ? '#fff' : t.sub, fontWeight: '600', fontSize: size * 0.38 }}>{initials(name)}</Text>}
    </View>
  );
}

export function Empty({ icon, title, body, loading }: { icon: keyof typeof Ionicons.glyphMap; title: string; body?: string; loading?: boolean }) {
  const t = useTheme();
  if (loading) return <View style={st.empty}><ActivityIndicator color={t.brand} /></View>;
  return (
    <View style={st.empty}>
      <Ionicons name={icon} size={44} color={t.sub} />
      <Text style={{ color: t.text, fontSize: 17, fontWeight: '600', marginTop: 12 }}>{title}</Text>
      {body ? <Text style={{ color: t.sub, textAlign: 'center', marginTop: 6, lineHeight: 20 }}>{body}</Text> : null}
    </View>
  );
}

export function Row({ left, title, subtitle, right, onPress, onLongPress, titleColor, bold }: {
  left?: ReactNode; title: string; subtitle?: string | null; right?: ReactNode; onPress?: () => void; onLongPress?: () => void; titleColor?: string; bold?: boolean;
}) {
  const t = useTheme();
  return (
    <Pressable onPress={onPress} onLongPress={onLongPress} style={({ pressed }) => [st.row, { borderColor: t.border, backgroundColor: pressed ? t.card : t.bg }]}>
      {left}
      <View style={{ flex: 1, marginLeft: left ? 12 : 0 }}>
        <Text numberOfLines={1} style={{ color: titleColor ?? t.text, fontSize: 16, fontWeight: bold ? '700' : '500' }}>{title}</Text>
        {subtitle ? <Text numberOfLines={2} style={{ color: t.sub, fontSize: 13.5, marginTop: 3, lineHeight: 18 }}>{subtitle}</Text> : null}
      </View>
      {right}
    </Pressable>
  );
}

export function Input(props: TextInputProps) {
  const t = useTheme();
  return <TextInput placeholderTextColor={t.sub} {...props} style={[{ backgroundColor: t.input, color: t.text, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16 }, props.style]} />;
}

export function Button({ title, onPress, kind = 'primary', busy, icon }: { title: string; onPress: () => void; kind?: 'primary' | 'danger' | 'ghost'; busy?: boolean; icon?: keyof typeof Ionicons.glyphMap }) {
  const t = useTheme();
  const bg = kind === 'primary' ? t.brand : kind === 'danger' ? t.danger : 'transparent';
  const fg = kind === 'ghost' ? t.brand : '#fff';
  return (
    <Pressable disabled={busy} onPress={onPress} style={({ pressed }) => [st.button, { backgroundColor: bg, opacity: pressed || busy ? 0.7 : 1 }]}>
      {busy ? <ActivityIndicator color={fg} /> : <>{icon && <Ionicons name={icon} size={18} color={fg} style={{ marginRight: 6 }} />}<Text style={{ color: fg, fontWeight: '600', fontSize: 16 }}>{title}</Text></>}
    </Pressable>
  );
}

const st = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, minHeight: 320 },
  button: { flexDirection: 'row', borderRadius: 12, paddingVertical: 14, paddingHorizontal: 20, alignItems: 'center', justifyContent: 'center' },
});
