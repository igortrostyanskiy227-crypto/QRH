import { Check } from 'lucide-react'

interface ChallengeResponseProps {
  challenge: string
  response: string
  checked?: boolean
  onToggle?: () => void
}

export function ChallengeResponse({ challenge, response, checked = false, onToggle }: ChallengeResponseProps) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        alignItems: 'center',
        gap: '12px',
        padding: '14px 16px',
        borderBottom: '1px solid var(--border)',
        cursor: onToggle ? 'pointer' : 'default',
        background: checked ? 'rgba(49, 201, 90, 0.04)' : 'transparent',
        transition: 'background 150ms',
      }}
      onClick={onToggle}
    >
      <span style={{ color: checked ? 'var(--text-2)' : 'var(--text)', fontSize: '16px', fontWeight: 500, lineHeight: '20px', textDecoration: checked ? 'line-through' : 'none' }}>
        {challenge}
      </span>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'space-between' }}>
        <span style={{
          fontWeight: 700,
          fontSize: '16px',
          lineHeight: '20px',
          letterSpacing: '0.02em',
          color: checked ? 'var(--success)' : 'var(--text)',
        }}>
          {response}
        </span>
        {onToggle && (
          <span style={{
            width: '20px',
            height: '20px',
            borderRadius: '4px',
            border: `1.5px solid ${checked ? 'var(--success)' : 'var(--border-2)'}`,
            background: checked ? 'var(--success)' : 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            transition: 'all 150ms',
          }}>
            {checked && <Check size={12} color="#fff" strokeWidth={3} />}
          </span>
        )}
      </div>
    </div>
  )
}
