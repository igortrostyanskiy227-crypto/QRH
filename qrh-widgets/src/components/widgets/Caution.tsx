import { Zap } from 'lucide-react'

interface CautionProps {
  text: string
}

export function Caution({ text }: CautionProps) {
  return (
    <div style={{
      display: 'flex',
      gap: '12px',
      padding: '12px 16px',
      borderLeft: '3px solid var(--caution)',
      background: 'rgba(255, 176, 32, 0.06)',
    }}>
      <Zap size={18} color="var(--caution)" strokeWidth={2} style={{ flexShrink: 0, marginTop: '1px' }} />
      <div>
        <p style={{ margin: '0 0 2px', fontSize: '14px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--caution)' }}>
          Caution
        </p>
        <p style={{ margin: 0, fontSize: '16px', fontWeight: 500, lineHeight: '20px', color: 'var(--text)' }}>
          {text}
        </p>
      </div>
    </div>
  )
}
