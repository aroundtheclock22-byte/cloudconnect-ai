import { useColorScheme } from 'react-native';

export const brand = '#2550EB';
const light = { bg: '#FFFFFF', card: '#F8FAFC', text: '#0F172A', sub: '#64748B', border: '#E2E8F0', input: '#F1F5F9', danger: '#E11D48', success: '#059669', bubbleIn: '#EEF2F7', brand };
const dark: typeof light = { bg: '#0B1220', card: '#111A2E', text: '#F1F5F9', sub: '#94A3B8', border: '#1E293B', input: '#162038', danger: '#FB7185', success: '#34D399', bubbleIn: '#1E293B', brand: '#5B7CFA' };
export type Theme = typeof light;
export const useTheme = (): Theme => (useColorScheme() === 'dark' ? dark : light);

export const formatPhone = (e?: string | null) => (e ?? '').replace(/^\+1(\d{3})(\d{3})(\d{4})$/, '($1) $2-$3');
export function when(iso?: string | null) {
  if (!iso) return '';
  const d = new Date(iso);
  const now = new Date();
  const days = Math.floor((new Date(now.toDateString()).getTime() - new Date(d.toDateString()).getTime()) / 86_400_000);
  if (days === 0) return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  if (days === 1) return 'Yesterday';
  if (days < 7) return d.toLocaleDateString([], { weekday: 'long' });
  return d.toLocaleDateString([], { month: 'short', day: 'numeric' });
}
export const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join('') || '#';
