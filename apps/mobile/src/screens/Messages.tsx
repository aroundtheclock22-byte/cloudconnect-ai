import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, Pressable, RefreshControl, Text, View } from 'react-native';
import { Avatar, Empty, Input, Row, useList } from '../components/ui';
import { api } from '../lib/api';
import { formatPhone, useTheme, when } from '../theme';

type Conversation = { id: string; kind: string; title?: string | null; participants: string[]; number?: string | null; lastMessage?: string | null; lastMessageAt?: string | null; unread?: number; contactName?: string | null };
type Message = { id: string; direction: 'inbound' | 'outbound'; status: string; body: string; createdAt?: string; error?: string | null };

const titleOf = (c: Conversation) => c.contactName ?? c.title ?? c.participants.map(formatPhone).join(', ');

export function MessagesScreen({ navigation }: { navigation: { setOptions: (o: object) => void } }) {
  const t = useTheme();
  const { data, loading, error, load } = useList<Conversation>('/v1/conversations');
  const [open, setOpen] = useState<Conversation | null>(null);
  useEffect(() => {
    navigation.setOptions(open
      ? { title: titleOf(open), headerLeft: () => <Pressable onPress={() => { setOpen(null); load(); }} style={{ paddingHorizontal: 12 }}><Ionicons name="chevron-back" size={26} color={t.brand} /></Pressable> }
      : { title: 'Messages', headerLeft: undefined });
  }, [open, navigation, t.brand, load]);
  if (open) return <Thread conversation={open} />;
  return (
    <FlatList
      style={{ backgroundColor: t.bg }}
      data={data}
      keyExtractor={(c) => c.id}
      refreshControl={<RefreshControl refreshing={loading && data.length > 0} onRefresh={load} />}
      ListEmptyComponent={<Empty loading={loading} icon="chatbubbles-outline" title={error ?? 'No conversations'} body={error ? 'Pull down to try again.' : 'Texts to your business number and team chats appear here.'} />}
      renderItem={({ item }) => (
        <Row
          left={<Avatar name={titleOf(item)} color={item.kind.includes('chat') ? '#7C3AED' : undefined} />}
          title={titleOf(item)}
          bold={!!item.unread}
          subtitle={item.lastMessage ?? ''}
          onPress={() => setOpen(item)}
          right={<View style={{ alignItems: 'flex-end', gap: 6 }}>
            <Text style={{ color: t.sub, fontSize: 13 }}>{when(item.lastMessageAt)}</Text>
            {item.unread ? <View style={{ backgroundColor: t.brand, borderRadius: 10, minWidth: 20, paddingHorizontal: 6, alignItems: 'center' }}><Text style={{ color: '#fff', fontSize: 12, fontWeight: '700' }}>{item.unread}</Text></View> : null}
          </View>}
        />
      )}
    />
  );
}

function Thread({ conversation: c }: { conversation: Conversation }) {
  const t = useTheme();
  const { data, load } = useList<Message>(`/v1/conversations/${c.id}/messages`);
  const [body, setBody] = useState('');
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const list = useRef<FlatList<Message>>(null);
  useEffect(() => { api(`/v1/conversations/${c.id}/read`, { method: 'POST' }).catch(() => undefined); }, [c.id]);
  const chat = c.kind.includes('chat');
  const send = async () => {
    const text = body.trim();
    if (!text || sending) return;
    setSending(true); setErr(null);
    try {
      await api(chat ? `/v1/chats/${c.id}/messages` : '/v1/messages', { body: chat ? { body: text } : { to: c.participants, from: c.number ?? undefined, body: text }, offlineQueue: true });
      setBody('');
      await load();
    } catch (e) { setErr((e as Error).message); } finally { setSending(false); }
  };
  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: t.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={90}>
      <FlatList
        ref={list}
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 12 }}
        data={data}
        keyExtractor={(m) => m.id}
        onContentSizeChange={() => list.current?.scrollToEnd({ animated: false })}
        renderItem={({ item: m }) => {
          const out = m.direction === 'outbound';
          return (
            <View style={{ alignSelf: out ? 'flex-end' : 'flex-start', maxWidth: '80%', marginVertical: 3 }}>
              <View style={{ backgroundColor: out ? t.brand : t.bubbleIn, borderRadius: 18, paddingHorizontal: 14, paddingVertical: 9 }}>
                <Text style={{ color: out ? '#fff' : t.text, fontSize: 16, lineHeight: 21 }}>{m.body}</Text>
              </View>
              {m.status === 'failed' || m.status === 'undelivered'
                ? <Text style={{ color: t.danger, fontSize: 12, marginTop: 3, textAlign: 'right' }}>Not delivered{m.error ? ` — ${m.error}` : ''}</Text>
                : null}
            </View>
          );
        }}
      />
      {err && <Text style={{ color: t.danger, paddingHorizontal: 12 }}>{err}</Text>}
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', padding: 8, gap: 8, borderTopWidth: 0.5, borderColor: t.border }}>
        <Input style={{ flex: 1, borderRadius: 20, paddingVertical: 9, maxHeight: 120 }} multiline value={body} onChangeText={setBody} placeholder={chat ? 'Message' : 'Text message'} />
        <Pressable accessibilityLabel="Send" onPress={send} style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: body.trim() ? t.brand : t.border, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="arrow-up" size={22} color="#fff" />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}
