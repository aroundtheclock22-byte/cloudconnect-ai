import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, RefreshControl, Text, View } from 'react-native';
import { Avatar, Empty, Row, useList } from '../components/ui';
import { placeCall } from '../components/placeCall';
import { formatPhone, useTheme, when } from '../theme';

type CallRow = { id: string; direction: 'inbound' | 'outbound' | 'internal'; status: string; from: string; to: string; startedAt: string; answeredAt?: string | null; durationSeconds?: number; sentiment?: string | null; userName?: string };

export function CallsScreen() {
  const t = useTheme();
  const [filter, setFilter] = useState<'all' | 'missed'>('all');
  const { data, loading, error, load } = useList<CallRow>('/v1/calls?limit=100');
  const contacts = useList<{ firstName: string; lastName: string; phones: string[] }>('/v1/contacts?limit=500');
  const names = useMemo(() => new Map(contacts.data.flatMap((c) => c.phones.map((p) => [p, `${c.firstName} ${c.lastName}`.trim()] as const))), [contacts.data]);
  const missed = (c: CallRow) => c.direction === 'inbound' && !c.answeredAt;
  const rows = filter === 'missed' ? data.filter(missed) : data;
  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <View style={{ flexDirection: 'row', margin: 12, backgroundColor: t.input, borderRadius: 10, padding: 3 }}>
        {(['all', 'missed'] as const).map((f) => (
          <Pressable key={f} onPress={() => setFilter(f)} style={{ flex: 1, paddingVertical: 7, borderRadius: 8, alignItems: 'center', backgroundColor: filter === f ? t.bg : 'transparent' }}>
            <Text style={{ color: t.text, fontWeight: filter === f ? '600' : '400' }}>{f === 'all' ? 'All' : 'Missed'}</Text>
          </Pressable>
        ))}
      </View>
      <FlatList
        data={rows}
        keyExtractor={(c) => c.id}
        refreshControl={<RefreshControl refreshing={loading && data.length > 0} onRefresh={load} />}
        ListEmptyComponent={<Empty loading={loading} icon="call-outline" title={error ?? 'No calls yet'} body={error ? 'Pull down to try again.' : 'Calls you make and receive will show up here.'} />}
        renderItem={({ item: c }) => {
          const other = c.direction === 'inbound' ? c.from : c.to;
          const m = missed(c);
          const name = names.get(other);
          const icon = c.direction === 'outbound' ? 'arrow-up-outline' : 'arrow-down-outline';
          const mins = c.durationSeconds ? `${Math.floor(c.durationSeconds / 60)}:${String(c.durationSeconds % 60).padStart(2, '0')}` : null;
          return (
            <Row
              left={<Avatar name={name ?? formatPhone(other)} />}
              title={name ?? formatPhone(other)}
              titleColor={m ? t.danger : undefined}
              subtitle={[m ? 'Missed' : c.direction === 'outbound' ? 'Outgoing' : 'Incoming', name ? formatPhone(other) : null, mins, c.sentiment ? `AI: ${c.sentiment}` : null].filter(Boolean).join(' · ')}
              onPress={() => placeCall(other, name)}
              right={<View style={{ alignItems: 'flex-end' }}><Text style={{ color: t.sub, fontSize: 13 }}>{when(c.startedAt)}</Text><Ionicons name={icon} size={14} color={m ? t.danger : t.sub} style={{ marginTop: 4 }} /></View>}
            />
          );
        }}
      />
    </View>
  );
}
