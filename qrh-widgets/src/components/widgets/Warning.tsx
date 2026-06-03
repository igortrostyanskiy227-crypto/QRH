import { AlertTriangle } from 'lucide-react'

interface WarningProps {
  text: string
}

export function Warning({ text }: WarningProps) {
  return (
    <div style={{
      display: 'flex',
      gap: '12px',
      padding: '12px 16px',
      borderLeft: '3px solid var(--danger)',
      background: 'rgba(255, 59, 48, 0.06)',
    }}>
      <AlertTriangle size={18} color="var(--danger)" strokeWidth={2} style={{ flexShrink: 0, marginTop: '1px' }} />
      <div>
        <p style={{ margin: '0 0 2px', fontSize: '14px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--danger)' }}>
          Warning
        </p>
        <p style={{ margin: 0, fontSize: '16px', fontWeight: 500, lineHeight: '20px', color: 'var(--text)' }}>
          {text}
        </p>
      </div>
    </div>
  )
}
