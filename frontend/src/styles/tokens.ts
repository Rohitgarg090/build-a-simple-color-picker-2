export const tokens = {
  primary: '#3b82f6',
  primaryFg: '#ffffff',
  background: '#f3f4f6',
  surface: '#ffffff',
  surfaceAlt: '#e5e7eb',
  text: '#1f2937',
  textMuted: '#6b7280',
  accent: '#6366f1',
  error: '#ef4444',
  success: '#22c55e',
  warning: '#f59e0b',
  border: '#d1d5db',
  fontFamily: 'Inter, system-ui, sans-serif',
  borderRadius: '8px',
} as const
export type Tokens = typeof tokens