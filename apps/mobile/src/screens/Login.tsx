import * as WebBrowser from 'expo-web-browser';
import { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, ScrollView, Text, View } from 'react-native';
import { Button, Input } from '../components/ui';
import { api, saveSession } from '../lib/api';
import { WEB_URL } from '../lib/config';
import { useTheme } from '../theme';

export function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const t = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mfa, setMfa] = useState('');
  const [needMfa, setNeedMfa] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setBusy(true); setError(null);
    try {
      const r = await api('/v1/auth/login', { body: { email: email.trim().toLowerCase(), password, ...(needMfa ? { mfaCode: mfa } : {}) } });
      if (r.mfaRequired) { setNeedMfa(true); return; }
      await saveSession(r);
      onLogin();
    } catch (e) { setError((e as Error).message); } finally { setBusy(false); }
  };
  const open = (p: string) => WebBrowser.openBrowserAsync(`${WEB_URL}${p}`);

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: t.bg }}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }} keyboardShouldPersistTaps="handled">
        <View style={{ alignItems: 'center', marginBottom: 32 }}>
          <Image source={require('../../assets/icon.png')} style={{ width: 76, height: 76, borderRadius: 18 }} />
          <Text style={{ color: t.text, fontSize: 28, fontWeight: '700', marginTop: 16 }}>CloudConnect AI</Text>
          <Text style={{ color: t.sub, fontSize: 15, marginTop: 6 }}>Your business phone, in your pocket</Text>
        </View>
        <View style={{ gap: 12 }}>
          <Input placeholder="Work email" autoCapitalize="none" autoCorrect={false} keyboardType="email-address" textContentType="username" autoComplete="email" value={email} onChangeText={setEmail} />
          <Input placeholder="Password" secureTextEntry textContentType="password" autoComplete="password" value={password} onChangeText={setPassword} onSubmitEditing={submit} />
          {needMfa && <Input placeholder="6-digit authentication code" keyboardType="number-pad" textContentType="oneTimeCode" maxLength={6} value={mfa} onChangeText={setMfa} autoFocus />}
          {error && <Text style={{ color: t.danger }}>{error}</Text>}
          <Button title={needMfa ? 'Verify' : 'Sign in'} onPress={submit} busy={busy} />
        </View>
        <Text style={{ color: t.sub, textAlign: 'center', marginTop: 24, lineHeight: 20 }}>
          Accounts are created by your organization&apos;s CloudConnect administrator.
        </Text>
        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 20, marginTop: 20 }}>
          <Text onPress={() => open('/support')} style={{ color: t.brand }}>Help</Text>
          <Text onPress={() => open('/privacy')} style={{ color: t.brand }}>Privacy</Text>
          <Text onPress={() => open('/terms')} style={{ color: t.brand }}>Terms</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
