import { Check } from 'lucide-react'

type StepState = 'pending' | 'active' | 'done'

interface StepProps {
  number: number
  text: string
  role?: string
  state?: StepState
  badge?: string
  noBorder?: boolean
}

const circleBg: Record<StepState, string> = {
  pending: 'transparent',
  active: 'var(--accent)',
  done: 'var(--success)',
}

const circleBorder: Record<StepState, string> = {
  pending: 'var(--border-2)',
  active: 'var(--accent)',
  done: 'var(--success)',
}

export function Step({ number, text, role, state = 'pending', badge, noBorder }: StepProps) {
  const isDone = state === 'done'

  return (
    <div style={{
      display: 'flex',
      gap: '14px',
      padding: '14px 16px',
      alignItems: 'flex-start',
      borderBottom: noBorder ? 'none' : '1px solid var(--border)',
    }}>
      <div style={{
        width: '28px',
        height: '28px',
        borderRadius: '50%',
        border: `1.5px solid ${circleBorder[state]}`,
        background: circleBg[state],
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        transition: 'all 200ms',
      }}>
        {isDone
          ? <Check size={14} color="#fff" strokeWidth={3} />
          : <span style={{ fontSize: '12px', fontWeight: 600, color: state === 'active' ? '#fff' : 'var(--text-2)' }}>{number}</span>
        }
      </div>

      <div style={{ flex: 1, minWidth: 0, paddingTop: '4px' }}>
        {badge && (
          <div style={{
            display: 'inline-block',
            fontSize: '14px',
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: 'var(--success)',
            marginBottom: '4px',
          }}>
            {badge}
          </div>
        )}
        <p style={{
          margin: 0,
          fontSize: '16px',
          fontWeight: 500,
          lineHeight: '20px',
          color: isDone ? 'var(--text-2)' : 'var(--text)',
          textDecoration: isDone ? 'line-through' : 'none',
        }}>
          {text}
        </p>
        {role && (
          <span style={{
            display: 'inline-block',
            marginTop: '4px',
            fontSize: '12px',
            color: 'var(--text-2)',
          }}>
            {role}
          </span>
        )}
      </div>
    </div>
  )
}
