import { ExternalLink, Image } from 'lucide-react'

interface RefProps {
  dmCode: string
  title: string
}

interface FigureProps {
  src: string
  caption: string
}

interface TableData {
  title: string
  columns: string[]
  rows: string[][]
}

interface ReferenceProps {
  dmRef?: RefProps
  figure?: FigureProps
  table?: TableData
}

function RefLink({ dmCode, title }: RefProps) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '10px 16px',
      borderBottom: '1px solid var(--border)',
      color: 'var(--accent)',
    }}>
      <ExternalLink size={14} strokeWidth={2} style={{ flexShrink: 0 }} />
      <span style={{ fontSize: '14px', fontWeight: 500 }}>{title}</span>
      <span style={{ fontSize: '12px', color: 'var(--text-2)', marginLeft: 'auto' }}>{dmCode}</span>
    </div>
  )
}

function Figure({ src, caption }: FigureProps) {
  return (
    <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>
      <div style={{
        borderRadius: 'var(--radius)',
        border: '1px solid var(--border)',
        background: 'var(--panel-2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '120px',
        overflow: 'hidden',
      }}>
        {src
          ? <img src={src} alt={caption} style={{ maxWidth: '100%', display: 'block' }} />
          : <Image size={32} color="var(--text-2)" />
        }
      </div>
      {caption && (
        <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--text-2)', textAlign: 'center' }}>
          {caption}
        </p>
      )}
    </div>
  )
}

function DataTable({ title, columns, rows }: TableData) {
  return (
    <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>
      {title && <p style={{ margin: '0 0 8px', fontSize: '13px', fontWeight: 600, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{title}</p>}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col} style={{ padding: '7px 10px', textAlign: 'left', borderBottom: '1px solid var(--border-2)', color: 'var(--text-2)', fontWeight: 500, fontSize: '12px', whiteSpace: 'nowrap' }}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j} style={{ padding: '7px 10px', borderBottom: i < rows.length - 1 ? '1px solid var(--border)' : 'none', color: 'var(--text)' }}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function Reference({ dmRef, figure, table }: ReferenceProps) {
  const refData = dmRef
  return (
    <>
      {refData && <RefLink {...refData} />}
      {figure && <Figure {...figure} />}
      {table && <DataTable {...table} />}
    </>
  )
}
