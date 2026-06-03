import { ChevronRight } from 'lucide-react'

type BranchType = 'yes' | 'no' | 'other' | 'option'

interface BranchOption {
  cond: string
  action: string
  type: BranchType
}

interface BranchProps {
  condition: string
  branches: BranchOption[]
  selected?: string | null
  onSelect?: (cond: string) => void
  embedded?: boolean
}

const typeColor: Record<BranchType, string> = {
  yes: 'var(--success)',
  no: 'var(--danger)',
  other: 'var(--accent)',
  option: 'var(--accent)',
}

const typeLabel: Record<BranchType, string> = {
  yes: 'ДА',
  no: 'НЕТ',
  other: 'ИЛИ',
  option: '',
}

export function Branch({ condition, branches, selected, onSelect, embedded }: BranchProps) {
  return (
    <div style={{ padding: embedded ? '8px 0' : '12px', borderBottom: embedded ? 'none' : '1px solid var(--border)' }}>

      {/* Single visual block: question + options */}
      <div style={{
        borderRadius: 'var(--radius)',
        border: '1px solid rgba(45, 120, 255, 0.3)',
        background: 'rgba(45, 120, 255, 0.06)',
        overflow: 'hidden',
      }}>

        {/* Condition */}
        <div style={{ padding: '12px 14px', borderBottom: '1px solid rgba(45, 120, 255, 0.15)' }}>
          <p style={{ margin: 0, fontSize: '16px', fontWeight: 600, lineHeight: '20px', color: 'var(--text)' }}>
            {condition}
          </p>
        </div>

        {/* Options */}
        <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {branches.map((b) => {
            const isSelected = selected === b.cond
            const isInactive = selected !== null && selected !== undefined && !isSelected
            const color = typeColor[b.type]
            const isOption = b.type === 'option'

            return (
              <button
                key={b.cond}
                onClick={() => onSelect?.(b.cond)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 12px',
                  borderRadius: 'var(--radius)',
                  border: `1px solid ${isSelected ? color : isInactive ? 'var(--border)' : 'var(--border-2)'}`,
                  background: isSelected ? `color-mix(in srgb, ${color} 10%, transparent)` : 'transparent',
                  cursor: onSelect ? 'pointer' : 'default',
                  opacity: isInactive ? 0.4 : 1,
                  transition: 'all 150ms',
                  textAlign: 'left',
                  width: '100%',
                }}
              >
                {!isOption && (
                  <span style={{
                    fontSize: '14px',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: isInactive ? 'var(--text-2)' : color,
                    minWidth: '32px',
                    flexShrink: 0,
                  }}>
                    {typeLabel[b.type]}
                  </span>
                )}
                <span style={{
                  fontSize: '16px',
                  fontWeight: 500,
                  lineHeight: '20px',
                  color: isInactive ? 'var(--text-2)' : 'var(--text)',
                  flex: 1,
                }}>
                  {b.cond}
                </span>
                {isSelected && <ChevronRight size={14} color={color} />}
              </button>
            )
          })}
        </div>

        {/* Selected action */}
        {selected && (
          <div style={{
            margin: '0 12px 12px',
            padding: '10px 12px',
            borderRadius: 'var(--radius)',
            background: 'var(--panel)',
            borderLeft: '2px solid var(--accent)',
          }}>
            <p style={{ margin: 0, fontSize: '16px', fontWeight: 500, lineHeight: '20px', color: 'var(--text)' }}>
              {branches.find(b => b.cond === selected)?.action}
            </p>
          </div>
        )}

      </div>
    </div>
  )
}
