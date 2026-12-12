import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { FlatList, RefreshControl, View } from 'react-native';
import { Avatar, Empty, Input, Row, useList } from '../components/ui';
import { placeCall } from '../components/placeCall';
import { formatPhone, useTheme } from '../theme';

type Contact = { id: string; firstName: string; lastName: string; company?: string | null; phones: string[]; favorite?: boolean };

export function ContactsScreen() {
  const t = useTheme();
  const [q, setQ] = useState('');
  const [debounced, setDebounced] = useState('');
  useEffect(() => { const h = setTimeout(() => setDebounced(q.trim()), 250); return () => clearTimeout(h); }, [q]);
  const { data, loading, error, load } = useList<Contact>(`/v1/contacts?limit=200${debounced ? `&q=${encodeURIComponent(debounced)}` : ''}`);
  const sorted = [...data].sort((a, b) => Number(!!b.favorite) - Number(!!a.favorite) || `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`));
  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <View style={{ padding: 12 }}>
        <Input placeholder="Search name, company or number" value={q} onChangeText={setQ} autoCorrect={false} clearButtonMode="while-editing" />
      </View>
      <FlatList
        data={sorted}
        keyExtractor={(c) => c.id}
        keyboardShouldPersistTaps="handled"
        refreshControl={<RefreshControl refreshing={loading && data.length > 0} onRefresh={load} />}
        ListEmptyComponent={<Empty loading={loading} icon="people-outline" title={error ?? (debounced ? 'No matches' : 'No contacts')} body={error ? 'Pull down to try again.' : 'Company and personal contacts from CloudConnect appear here.'} />}
        renderItem={({ item: c }) => {
          const name = `${c.firstName} ${c.lastName}`.trim();
          return (
            <Row
              left={<Avatar name={name} />}
              title={name}
              subtitle={[c.company, formatPhone(c.phones[0])].filter(Boolean).join(' · ')}
              onPress={() => c.phones[0] && placeCall(c.phones[0], name)}
              right={<View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                {c.favorite ? <Ionicons name="star" size={16} color="#F59E0B" /> : null}
                {c.phones[0] ? <Ionicons name="call-outline" size={20} color={t.brand} /> : null}
              </View>}
            />
          );
        }}
      />
    </View>
  );
}
