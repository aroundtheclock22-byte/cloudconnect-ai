import { Ionicons } from '@expo/vector-icons';
import { AudioPlayer, createAudioPlayer, setAudioModeAsync } from 'expo-audio';
import { useEffect, useRef, useState } from 'react';
import { Alert, FlatList, Pressable, RefreshControl, Text, View } from 'react-native';
import { Avatar, Empty, useList } from '../components/ui';
import { placeCall } from '../components/placeCall';
import { api } from '../lib/api';
import { formatPhone, useTheme, when } from '../theme';

type Voicemail = { id: string; from: string; durationSeconds: number; transcript?: string | null; aiSummary?: string | null; isRead: boolean; createdAt: string; contactName?: string | null };

export function VoicemailScreen() {
  const t = useTheme();
  const { data, loading, error, load } = useList<Voicemail>('/v1/voicemails');
  const [playing, setPlaying] = useState<string | null>(null);
  const player = useRef<AudioPlayer | null>(null);
  useEffect(() => () => player.current?.remove(), []);

  const toggle = async (v: Voicemail) => {
    player.current?.remove(); player.current = null;
    if (playing === v.id) { setPlaying(null); return; }
    try {
      const { url } = await api<{ url: string }>(`/v1/voicemails/${v.id}/audio`);
      await setAudioModeAsync({ playsInSilentMode: true });
      const p = createAudioPlayer({ uri: url });
      player.current = p;
      p.addListener('playbackStatusUpdate', (s) => { if (s.didJustFinish) setPlaying(null); });
      p.play();
      setPlaying(v.id);
      if (!v.isRead) api(`/v1/voicemails/${v.id}`, { method: 'PATCH', body: { isRead: true } }).catch(() => undefined);
    } catch (e) { Alert.alert('Could not play voicemail', (e as Error).message); }
  };

  return (
    <FlatList
      style={{ backgroundColor: t.bg }}
      data={data}
      keyExtractor={(v) => v.id}
      refreshControl={<RefreshControl refreshing={loading && data.length > 0} onRefresh={load} />}
      ListEmptyComponent={<Empty loading={loading} icon="recording-outline" title={error ?? 'No voicemail'} body={error ? 'Pull down to try again.' : 'New voicemails, with AI transcripts and summaries, appear here.'} />}
      renderItem={({ item: v }) => {
        const name = v.contactName ?? formatPhone(v.from);
        return (
          <View style={{ flexDirection: 'row', padding: 16, borderBottomWidth: 0.5, borderColor: t.border, gap: 12 }}>
            <Avatar name={name} />
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ color: t.text, fontSize: 16, fontWeight: v.isRead ? '500' : '700', flexShrink: 1 }} numberOfLines={1}>{!v.isRead ? '● ' : ''}{name}</Text>
                <Text style={{ color: t.sub, fontSize: 13 }}>{when(v.createdAt)}</Text>
              </View>
              {v.aiSummary ? <Text style={{ color: t.text, marginTop: 6, lineHeight: 20 }}><Text style={{ color: t.brand, fontWeight: '600' }}>AI summary  </Text>{v.aiSummary}</Text> : null}
              {!v.aiSummary && v.transcript ? <Text style={{ color: t.sub, marginTop: 6, lineHeight: 20 }} numberOfLines={3}>{v.transcript}</Text> : null}
              <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
                <Pressable onPress={() => toggle(v)} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: t.input, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 6 }}>
                  <Ionicons name={playing === v.id ? 'pause' : 'play'} size={16} color={t.brand} />
                  <Text style={{ color: t.text, marginLeft: 6 }}>{Math.floor(v.durationSeconds / 60)}:{String(v.durationSeconds % 60).padStart(2, '0')}</Text>
                </Pressable>
                <Pressable onPress={() => placeCall(v.from, v.contactName ?? undefined)} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: t.input, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 6 }}>
                  <Ionicons name="call" size={15} color={t.success} />
                  <Text style={{ color: t.text, marginLeft: 6 }}>Call back</Text>
                </Pressable>
              </View>
            </View>
          </View>
        );
      }}
    />
  );
}
