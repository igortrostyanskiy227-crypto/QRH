type IndicatorState = 'normal' | 'warning' | 'fire' | 'off'

interface Indicator {
  label: string
  state: IndicatorState
}

interface SystemStateProps {
  title?: string
  indicators: Indicator[]
}

const stateColor: Record<IndicatorState, string> = {
  normal: 'var(--success)',
  warning: 'var(--caution)',
  fire: 'var(--danger)',
  off: 'var(--text-2)',
}

const stateBg: Record<IndicatorState, string> = {
  normal: 'rgba(49, 201, 90, 0.08)',
  warning: 'rgba(255, 176, 32, 0.08)',
  fire: 'rgba(255, 59, 48, 0.08)',
  off: 'rgba(155, 167, 180, 0.06)',
}

const stateBorder: Record<IndicatorState, string> = {
  normal: 'rgba(49, 201, 90, 0.2)',
  warning: 'rgba(255, 176, 32, 0.2)',
  fire: 'rgba(255, 59, 48, 0.2)',
  off: 'rgba(155, 167, 180, 0.12)',
}

export function SystemState({ title, indicators }: SystemStateProps) {
  return (
    <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
      {title && (
        <p style={{ margin: '0 0 10px', fontSize: '14px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-2)' }}>
          {title}
        </p>
      )}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {indicators.map((ind) => (
          <div
            key={ind.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 10px',
              borderRadius: '6px',
              border: `1px solid ${stateBorder[ind.state]}`,
              background: stateBg[ind.state],
            }}
          >
            <span style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: stateColor[ind.state],
              flexShrink: 0,
              boxShadow: ind.state !== 'off' ? `0 0 6px ${stateColor[ind.state]}` : 'none',
            }} />
            <span style={{
              fontSize: '14px',
              fontWeight: 700,
              letterSpacing: '0.04em',
              color: stateColor[ind.state],
              textTransform: 'uppercase',
            }}>
              {ind.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
