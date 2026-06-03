import { useState } from 'react'
import { EngineFailure } from './flows/EngineFailure'
import { EngineFire } from './flows/EngineFire'
import {
  ChallengeResponse,
  Step,
  Branch,
  SystemState,
  Warning,
  Caution,
  Note,
  Reference,
} from './components/widgets'

const SECTIONS = [
  '1. ChallengeResponse',
  '2. Step',
  '3. Branch',
  '4. SystemState',
  '5. Warning',
  '6. Caution',
  '7. Note',
  '8. Reference',
]

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: '24px' }}>
      <h2 style={{
        margin: '0 0 2px',
        fontSize: '11px',
        fontWeight: 600,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        color: 'var(--text-2)',
        padding: '0 4px',
      }}>
        {title}
      </h2>
      <div style={{
        borderRadius: 'var(--radius)',
        border: '1px solid var(--border)',
        background: 'var(--panel)',
        overflow: 'hidden',
      }}>
        {children}
      </div>
    </section>
  )
}

export default function App() {
  const [view, setView] = useState<'library' | 'flow' | 'fire'>('library')
  const [checklist, setChecklist] = useState<Record<string, boolean>>({})
  const [stepState, setStepState] = useState<'pending' | 'active' | 'done'>('active')
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>

      {/* Top nav */}
      <div style={{
        display: 'flex',
        gap: '4px',
        padding: '12px 16px',
        borderBottom: '1px solid var(--border)',
        background: 'var(--bg)',
        position: 'sticky',
        top: 0,
        zIndex: 20,
      }}>
        {([
          ['library', 'Компоненты'],
          ['flow',    '3.3 · Отказ двигателя'],
          ['fire',    '3.2.2 · Пожар'],
        ] as const).map(([v, label]) => (
          <button
            key={v}
            onClick={() => setView(v)}
            style={{
              padding: '6px 14px',
              borderRadius: '6px',
              border: `1px solid ${view === v ? 'var(--accent)' : 'var(--border-2)'}`,
              background: view === v ? 'rgba(45,120,255,0.12)' : 'transparent',
              color: view === v ? 'var(--accent)' : 'var(--text-2)',
              fontSize: '13px',
              fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {view === 'flow' && <EngineFailure />}
      {view === 'fire' && <EngineFire />}
      {view === 'library' && <div style={{ display: 'flex', flex: 1 }}>

      {/* Sidebar */}
      <nav style={{
        width: '220px',
        flexShrink: 0,
        borderRight: '1px solid var(--border)',
        padding: '24px 12px',
        position: 'sticky',
        top: 0,
        height: '100dvh',
        overflowY: 'auto',
      }}>
        <p style={{ margin: '0 0 16px 4px', fontSize: '13px', fontWeight: 600, color: 'var(--text-2)', letterSpacing: '0.04em' }}>
          QRH Widgets
        </p>
        {SECTIONS.map((s) => (
          <a
            key={s}
            href={`#section-${s[0]}`}
            style={{
              display: 'block',
              padding: '6px 8px',
              borderRadius: '6px',
              fontSize: '13px',
              color: 'var(--text-2)',
              textDecoration: 'none',
              marginBottom: '2px',
              transition: 'color 150ms, background 150ms',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text)'; (e.currentTarget as HTMLAnchorElement).style.background = 'var(--panel-2)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-2)'; (e.currentTarget as HTMLAnchorElement).style.background = 'transparent' }}
          >
            {s}
          </a>
        ))}
      </nav>

      {/* Main */}
      <main style={{ flex: 1, padding: '32px 40px', maxWidth: '680px' }}>
        <h1 style={{ margin: '0 0 8px', fontSize: '20px', fontWeight: 600, color: 'var(--text)' }}>
          QRH Widget Library
        </h1>
        <p style={{ margin: '0 0 40px', fontSize: '14px', color: 'var(--text-2)' }}>
          Ми-171А3 — 8 компонентов для процедур и чек-листов
        </p>

        {/* 1 */}
        <div id="section-1">
          <Card title="1. ChallengeResponse — чек-лист">
            <ChallengeResponse
              challenge="Топливная система"
              response="ВКЛЮЧЕНА"
              checked={checklist['fuel']}
              onToggle={() => setChecklist(p => ({ ...p, fuel: !p.fuel }))}
            />
            <ChallengeResponse
              challenge="Гидросистема"
              response="НОРМА"
              checked={checklist['hydro']}
              onToggle={() => setChecklist(p => ({ ...p, hydro: !p.hydro }))}
            />
            <ChallengeResponse
              challenge="Авионика"
              response="ВКЛ"
              checked={checklist['av']}
              onToggle={() => setChecklist(p => ({ ...p, av: !p.av }))}
            />
          </Card>
        </div>

        {/* 2 */}
        <div id="section-2">
          <Card title="2. Step — шаг процедуры">
            <div style={{ display: 'flex', gap: '8px', padding: '12px 16px 0', flexWrap: 'wrap' }}>
              {(['pending', 'active', 'done'] as const).map(s => (
                <button
                  key={s}
                  onClick={() => setStepState(s)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '6px',
                    border: `1px solid ${stepState === s ? 'var(--accent)' : 'var(--border-2)'}`,
                    background: stepState === s ? 'rgba(45,120,255,0.12)' : 'transparent',
                    color: stepState === s ? 'var(--accent)' : 'var(--text-2)',
                    fontSize: '12px',
                    cursor: 'pointer',
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
            <Step number={1} text="КВС перевести вертолёт на снижение" state={stepState} />
            <Step number={2} text="Горящий двигатель аварийно выключить" role="КВС" state="pending" badge="см. п. 3.1.3" />
            <Step number={3} text="Вертолёт обесточить" state="done" />
          </Card>
        </div>

        {/* 3 */}
        <div id="section-3">
          <Card title="3. Branch — развилка">
            <Branch
              condition="Автоматика 1-й очереди СППЗ сработала?"
              branches={[
                { cond: 'Индикатор горит ЗЕЛЁНЫМ', action: 'Продолжайте выполнение взлёта.', type: 'yes' },
                { cond: 'Индикатор горит КРАСНЫМ', action: 'Прекратите взлёт. Выполните аварийную посадку.', type: 'no' },
              ]}
              selected={selected}
              onSelect={(c) => setSelected(c === selected ? null : c)}
            />
          </Card>
        </div>

        {/* 4 */}
        <div id="section-4">
          <Card title="4. SystemState — состояние систем">
            <SystemState
              title="Индикация на пульте ППЗ"
              indicators={[
                { label: 'ЛЕВ ДВИГ ПОЖАР', state: 'fire' },
                { label: 'ПРАВ ДВИГ', state: 'normal' },
                { label: 'ГИДРОСИСТЕМА', state: 'warning' },
                { label: 'ТОПЛИВО', state: 'normal' },
                { label: 'АВИОНИКА', state: 'off' },
              ]}
            />
          </Card>
        </div>

        {/* 5 */}
        <div id="section-5">
          <Card title="5. Warning — предупреждение">
            <Warning text="Не допускается эксплуатация при давлении масла ниже 2 кгс/см². Немедленно прекратить полёт." />
          </Card>
        </div>

        {/* 6 */}
        <div id="section-6">
          <Card title="6. Caution — внимание">
            <Caution text="Повторный запуск двигателя без охлаждения не менее 2 минут приведёт к перегреву турбины." />
          </Card>
        </div>

        {/* 7 */}
        <div id="section-7">
          <Card title="7. Note — примечание">
            <Note text="При высоте ниже 200 м перейти в режим авторотации. Скорость снижения не более 3 м/с." />
          </Card>
        </div>

        {/* 8 */}
        <div id="section-8">
          <Card title="8. Reference — ссылка / рисунок / таблица">
            <Reference dmRef={{ dmCode: 'DMC-MI171A3-3-1-3', title: 'Аварийное выключение двигателя' }} />
            <Reference
              figure={{ src: '', caption: 'Рис. 3.1 — Пульт пожаротушения СППЗ' }}
            />
            <Reference
              table={{
                title: 'Предельные параметры двигателя',
                columns: ['Параметр', 'Норма', 'Предел'],
                rows: [
                  ['Давление масла', '3–5 кгс/см²', '< 2 кгс/см²'],
                  ['Температура масла', '50–80 °C', '> 110 °C'],
                  ['ТГТ на МГ', '< 700 °C', '> 820 °C'],
                ],
              }}
            />
          </Card>
        </div>
      </main>
    </div>}
    </div>
  )
}
