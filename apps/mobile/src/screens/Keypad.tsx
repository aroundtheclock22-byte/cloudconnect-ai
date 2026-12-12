import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { placeCall } from '../components/placeCall';
import { formatPhone, useTheme } from '../theme';

const KEYS: [string, string][] = [['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'], ['*', ''], ['0', '+'], ['#', '']];

/** Turns what was typed into E.164 for US numbers; leaves extensions and international numbers alone. */
export const toDialable = (n: string) => (/^\d{10}$/.test(n) ? `+1${n}` : /^1\d{10}$/.test(n) ? `+${n}` : n);

export function KeypadScreen({ route }: { route?: { params?: { number?: string } } }) {
  const t = useTheme();
  const [n, setN] = useState('');
  useEffect(() => { if (route?.params?.number) setN(route.params.number); }, [route?.params?.number]);
  return (
    <View style={{ flex: 1, backgroundColor: t.bg, alignItems: 'center', justifyContent: 'center', paddingBottom: 12 }}>
      <Text numberOfLines={1} adjustsFontSizeToFit style={{ color: t.text, fontSize: 34, fontWeight: '300', minHeight: 48, marginBottom: 24, paddingHorizontal: 24 }}>
        {formatPhone(toDialable(n)) || n}
      </Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', width: 288, justifyContent: 'space-between', rowGap: 16 }}>
        {KEYS.map(([k, letters]) => (
          <Pressable key={k} onPress={() => setN(n + k)} onLongPress={() => k === '0' && setN(n + '+')}
            style={({ pressed }) => ({ width: 80, height: 80, borderRadius: 40, alignItems: 'center', justifyContent: 'center', backgroundColor: pressed ? t.border : t.input })}>
            <Text style={{ color: t.text, fontSize: 32 }}>{k}</Text>
            {letters ? <Text style={{ color: t.sub, fontSize: 10, letterSpacing: 2, fontWeight: '600' }}>{letters}</Text> : null}
          </Pressable>
        ))}
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', width: 288, justifyContent: 'space-between', marginTop: 20 }}>
        <View style={{ width: 80 }} />
        <Pressable accessibilityLabel="Call" onPress={() => n && placeCall(toDialable(n))} style={({ pressed }) => ({ width: 80, height: 80, borderRadius: 40, backgroundColor: t.success, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.8 : 1 })}>
          <Ionicons name="call" size={34} color="#fff" />
        </Pressable>
        <Pressable accessibilityLabel="Delete" onPress={() => setN(n.slice(0, -1))} onLongPress={() => setN('')} style={{ width: 80, height: 80, alignItems: 'center', justifyContent: 'center' }}>
          {n ? <Ionicons name="backspace-outline" size={28} color={t.sub} /> : null}
        </Pressable>
      </View>
    </View>
  );
}
