import { Ionicons } from '@expo/vector-icons';
import * as LocalAuthentication from 'expo-local-authentication';
import * as WebBrowser from 'expo-web-browser';
import { ReactNode, useEffect, useState } from 'react';
import { Alert, Modal, Pressable, ScrollView, Switch, Text, View } from 'react-native';
import { Avatar, Button, Input, useList } from '../components/ui';
import { api, clearSession, signOut } from '../lib/api';
import { unregisterVoice } from '../lib/calling';
import { WEB_URL } from '../lib/config';
import { secureDelete, secureGet, secureSet } from '../lib/secure';
import { useTheme, when } from '../theme';

type Me = { id: string; email: string; firstName: string; lastName: string; extension?: string | null; organization?: { name: string } };
type Meeting = { id: string; title: string; joinCode: string; scheduledStart?: string | null };

export const appLockEnabled = async () => (await secureGet('appLock')) === 'on';

export function SettingsScreen({ voiceReady }: { voiceReady: boolean | null }) {
  const t = useTheme();
  const [me, setMe] = useState<Me | null>(null);
  const [lock, setLock] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const meetings = useList<Meeting>('/v1/meetings?upcoming=true');
  useEffect(() => {
    api<Me>('/v1/auth/me').then(setMe).catch(() => undefined);
    appLockEnabled().then(setLock);
  }, []);

  const toggleLock = async (on: boolean) => {
    if (on) {
      if (!(await LocalAuthentication.hasHardwareAsync()) || !(await LocalAuthentication.isEnrolledAsync())) {
        Alert.alert('Not available', 'Set up Face ID, Touch ID or a fingerprint in your phone settings first.');
        return;
      }
      const r = await LocalAuthentication.authenticateAsync({ promptMessage: 'Turn on app lock' });
      if (!r.success) return;
      await secureSet('appLock', 'on');
    } else await secureDelete('appLock');
    setLock(on);
  };
  const open = (p: string) => WebBrowser.openBrowserAsync(`${WEB_URL}${p}`);
  const name = me ? `${me.firstName} ${me.lastName}`.trim() : '';

  return (
    <ScrollView style={{ flex: 1, backgroundColor: t.card }} contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={{ alignItems: 'center', paddingVertical: 24 }}>
        <Avatar name={name || '?'} size={72} color={t.brand} />
        <Text style={{ color: t.text, fontSize: 20, fontWeight: '600', marginTop: 12 }}>{name}</Text>
        <Text style={{ color: t.sub, marginTop: 4 }}>{me?.email}</Text>
        {me?.organization?.name || me?.extension ? <Text style={{ color: t.sub, marginTop: 2 }}>{[me?.organization?.name, me?.extension ? `Ext. ${me.extension}` : null].filter(Boolean).join(' · ')}</Text> : null}
      </View>

      <Section title="Calling">
        <Item icon="call-outline" label="Incoming calls" value={voiceReady === null ? 'Checking…' : voiceReady ? 'On' : 'Not set up'} />
        <Item icon="lock-closed-outline" label="App lock" right={<Switch value={lock} onValueChange={toggleLock} />} />
      </Section>

      <Section title="Upcoming meetings">
        {meetings.data.length === 0
          ? <Item icon="videocam-outline" label={meetings.loading ? 'Loading…' : 'No upcoming meetings'} />
          : meetings.data.slice(0, 5).map((m) => <Item key={m.id} icon="videocam-outline" label={m.title} value={m.scheduledStart ? when(m.scheduledStart) : 'Now'} onPress={() => open(`/meet/${m.joinCode}`)} />)}
      </Section>

      <Section title="About">
        <Item icon="help-circle-outline" label="Help & support" onPress={() => open('/support')} />
        <Item icon="shield-checkmark-outline" label="Privacy policy" onPress={() => open('/privacy')} />
        <Item icon="document-text-outline" label="Terms of service" onPress={() => open('/terms')} />
      </Section>

      <Section title="Account">
        <Item icon="log-out-outline" label="Sign out" onPress={() => Alert.alert('Sign out?', undefined, [{ text: 'Cancel', style: 'cancel' }, { text: 'Sign out', style: 'destructive', onPress: async () => { await unregisterVoice(); await signOut(); } }])} />
        <Item icon="trash-outline" label="Delete account" danger onPress={() => setDeleting(true)} />
      </Section>
      <DeleteAccount visible={deleting} onClose={() => setDeleting(false)} />
    </ScrollView>
  );
}

function DeleteAccount({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const t = useTheme();
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const confirm = async () => {
    setBusy(true); setError(null);
    try {
      await unregisterVoice();
      await api('/v1/auth/me', { method: 'DELETE', body: { password } });
      onClose();
      await clearSession();
      Alert.alert('Account deleted', 'Your CloudConnect account has been deleted.');
    } catch (e) { setError((e as Error).message); } finally { setBusy(false); }
  };
  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: t.bg, padding: 24, gap: 14 }}>
        <Text style={{ color: t.text, fontSize: 22, fontWeight: '700', marginTop: 12 }}>Delete account</Text>
        <Text style={{ color: t.sub, lineHeight: 21 }}>
          This permanently deletes your profile, sign-in, devices and personal contacts. Call and message records that belong
          to your organization are kept without your name. This cannot be undone.
        </Text>
        <Input placeholder="Password (leave blank if you sign in with Google, Microsoft or Apple)" secureTextEntry value={password} onChangeText={setPassword} />
        {error && <Text style={{ color: t.danger }}>{error}</Text>}
        <Button title="Delete my account" kind="danger" busy={busy} onPress={confirm} />
        <Button title="Cancel" kind="ghost" onPress={onClose} />
      </View>
    </Modal>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  const t = useTheme();
  return (
    <View style={{ marginTop: 18 }}>
      <Text style={{ color: t.sub, fontSize: 13, textTransform: 'uppercase', marginHorizontal: 20, marginBottom: 6 }}>{title}</Text>
      <View style={{ backgroundColor: t.bg, borderRadius: 12, marginHorizontal: 16, overflow: 'hidden' }}>{children}</View>
    </View>
  );
}

function Item({ icon, label, value, right, onPress, danger }: { icon: keyof typeof Ionicons.glyphMap; label: string; value?: string; right?: ReactNode; onPress?: () => void; danger?: boolean }) {
  const t = useTheme();
  return (
    <Pressable onPress={onPress} disabled={!onPress} style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 13, borderBottomWidth: 0.5, borderColor: t.border, backgroundColor: pressed ? t.input : t.bg })}>
      <Ionicons name={icon} size={20} color={danger ? t.danger : t.brand} />
      <Text numberOfLines={1} style={{ flex: 1, marginLeft: 12, color: danger ? t.danger : t.text, fontSize: 16 }}>{label}</Text>
      {value ? <Text style={{ color: t.sub }}>{value}</Text> : null}
      {right}
      {onPress && !right ? <Ionicons name="chevron-forward" size={18} color={t.sub} style={{ marginLeft: 6 }} /> : null}
    </Pressable>
  );
}
