import { Info } from 'lucide-react'

interface NoteProps {
  text: string
}

export function Note({ text }: NoteProps) {
  return (
    <div style={{
      display: 'flex',
      gap: '12px',
      padding: '12px 16px',
      background: 'rgba(45, 120, 255, 0.05)',
    }}>
      <Info size={18} color="var(--accent)" strokeWidth={2} style={{ flexShrink: 0, marginTop: '1px' }} />
      <div>
        <p style={{ margin: '0 0 2px', fontSize: '14px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent)' }}>
          Note
        </p>
        <p style={{ margin: 0, fontSize: '16px', fontWeight: 500, lineHeight: '20px', color: 'var(--text)' }}>
          {text}
        </p>
      </div>
    </div>
  )
}
