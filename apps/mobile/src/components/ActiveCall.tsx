import { Ionicons } from '@expo/vector-icons';
import { AudioDevice, Call } from '@twilio/voice-react-native-sdk';
import { useEffect, useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { onActiveCall, voice } from '../lib/calling';
import { formatPhone } from '../theme';

const DIGITS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];

/** In-app call screen (the system CallKit / ConnectionService UI handles the lock screen). */
export function ActiveCall() {
  const [call, setCall] = useState<Call | null>(null);
  const [state, setState] = useState('connecting');
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(false);
  const [keypad, setKeypad] = useState(false);
  const [digits, setDigits] = useState('');
  const [start, setStart] = useState<number | null>(null);
  const [, tick] = useState(0);

  useEffect(() => onActiveCall((c) => {
    setCall(c); setMuted(false); setSpeaker(false); setKeypad(false); setDigits(''); setStart(null);
    if (!c) return;
    setState(c.getState());
    c.on(Call.Event.Ringing, () => setState('ringing'));
    c.on(Call.Event.Connected, () => { setState('connected'); setStart(Date.now()); });
    c.on(Call.Event.Reconnecting, () => setState('reconnecting'));
    c.on(Call.Event.Reconnected, () => setState('connected'));
  }), []);
  useEffect(() => { if (!start) return; const h = setInterval(() => tick((n) => n + 1), 1000); return () => clearInterval(h); }, [start]);
  if (!call) return null;

  const secs = start ? Math.floor((Date.now() - start) / 1000) : 0;
  const status = state === 'connected' ? `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}` : state === 'ringing' ? 'Ringing…' : state === 'reconnecting' ? 'Reconnecting…' : 'Calling…';
  const other = call.getTo()?.startsWith('client:') ? call.getFrom() : call.getTo() ?? call.getFrom();

  const toggleSpeaker = async () => {
    const { audioDevices } = await voice.getAudioDevices();
    const want = speaker ? AudioDevice.Type.Earpiece : AudioDevice.Type.Speaker;
    const d = audioDevices.find((x) => x.type === want);
    if (d) { await d.select(); setSpeaker(!speaker); }
  };
  const Btn = ({ icon, label, on, onPress }: { icon: keyof typeof Ionicons.glyphMap; label: string; on?: boolean; onPress: () => void }) => (
    <Pressable onPress={onPress} style={{ alignItems: 'center', width: 84 }}>
      <View style={{ width: 68, height: 68, borderRadius: 34, backgroundColor: on ? '#fff' : 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name={icon} size={28} color={on ? '#0B1220' : '#fff'} />
      </View>
      <Text style={{ color: '#fff', marginTop: 6, fontSize: 13 }}>{label}</Text>
    </Pressable>
  );

  return (
    <Modal visible animationType="slide" presentationStyle="fullScreen" onRequestClose={() => undefined}>
      <View style={{ flex: 1, backgroundColor: '#0B1220', alignItems: 'center', paddingTop: 100, paddingBottom: 60 }}>
        <Text style={{ color: '#fff', fontSize: 30, fontWeight: '300' }}>{formatPhone(other ?? '') || 'Call'}</Text>
        <Text style={{ color: '#94A3B8', fontSize: 17, marginTop: 8 }}>{keypad && digits ? digits : status}</Text>
        <View style={{ flex: 1, justifyContent: 'center' }}>
          {keypad ? (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', width: 270, justifyContent: 'space-between', rowGap: 14 }}>
              {DIGITS.map((d) => (
                <Pressable key={d} onPress={() => { call.sendDigits(d); setDigits(digits + d); }} style={{ width: 76, height: 76, borderRadius: 38, backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ color: '#fff', fontSize: 30 }}>{d}</Text>
                </Pressable>
              ))}
            </View>
          ) : (
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Btn icon={muted ? 'mic-off' : 'mic-outline'} label="Mute" on={muted} onPress={async () => setMuted(await call.mute(!muted))} />
              <Btn icon="keypad-outline" label="Keypad" onPress={() => setKeypad(true)} />
              <Btn icon="volume-high-outline" label="Speaker" on={speaker} onPress={toggleSpeaker} />
            </View>
          )}
        </View>
        {keypad && <Text onPress={() => setKeypad(false)} style={{ color: '#fff', fontSize: 16, marginBottom: 20 }}>Hide keypad</Text>}
        <Pressable accessibilityLabel="End call" onPress={() => call.disconnect()} style={{ width: 76, height: 76, borderRadius: 38, backgroundColor: '#E11D48', alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="call" size={32} color="#fff" style={{ transform: [{ rotate: '135deg' }] }} />
        </Pressable>
      </View>
    </Modal>
  );
}
