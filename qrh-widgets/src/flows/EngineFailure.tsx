import { useState } from 'react'
import { Step } from '../components/widgets/Step'
import { Branch } from '../components/widgets/Branch'
import { SystemState } from '../components/widgets/SystemState'
import { Warning } from '../components/widgets/Warning'
import { Caution } from '../components/widgets/Caution'
import { Note } from '../components/widgets/Note'

import svgMfd from '../assets/illustrations/Проверка сообщения на МФИ (многофункциональный индикатор).svg'
import svgEngineCutoff from '../assets/illustrations/Горящий двигатель аварийно выключить (вниз).svg'
import svgDescent from '../assets/illustrations/Вертолёт снижается (КВС — перевести на снижение).svg'
import svgLanding from '../assets/illustrations/Посадка на выбранную площадку (аварийная посадка).svg'

// Step circle: padding-left 16 + circle width 28 + gap 14 = 58px
const LINE_X = 29   // circle center x
const INDENT = 58   // left edge of step text — all block content aligns here

function Illustration({ src }: { src: string }) {
  return (
    <div style={{
      marginLeft: INDENT, marginRight: '16px', marginBottom: '16px',
      borderRadius: '8px', overflow: 'hidden',
      border: '1px solid var(--border)', background: 'var(--panel-2)',
    }}>
      <img src={src} alt="" style={{ width: '100%', display: 'block', maxHeight: '160px', objectFit: 'contain' }} />
    </div>
  )
}

// Indents any block-level content to align with step text
function Indented({ children }: { children: React.ReactNode }) {
  return <div style={{ marginLeft: INDENT, marginRight: '12px', marginBottom: '4px' }}>{children}</div>
}


type LineState = 'active' | 'done' | 'pending'

const lineColor: Record<LineState, string> = {
  active: 'var(--accent)',
  done: 'rgba(49,201,90,0.35)',
  pending: 'rgba(255,255,255,0.08)',
}

const BLOCK_GAP = 28  // equal gap between all step circles

function StepBlock({
  id, state, isFirst, isLast, children,
}: {
  id: string
  state: LineState
  isFirst?: boolean
  isLast?: boolean
  children: React.ReactNode
}) {
  return (
    <div id={id} style={{ position: 'relative', paddingBottom: isLast ? 0 : BLOCK_GAP }}>
      <div style={{
        position: 'absolute',
        left: `${LINE_X}px`,
        top: isFirst ? '42px' : 0,
        bottom: isLast ? 'calc(100% - 42px)' : 0,
        width: '2px',
        background: lineColor[state],
        transition: 'background 300ms',
        zIndex: 0,
        pointerEvents: 'none',
      }} />
      <div style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </div>
    </div>
  )
}

export function EngineFailure() {
  const [doneBranch, setDoneBranch] = useState<string | null>(null)
  const [continueBranch, setContinueBranch] = useState<string | null>(null)
  const [doneSteps, setDoneSteps] = useState<Set<number>>(new Set())

  function toggleStep(n: number) {
    setDoneSteps(prev => {
      const next = new Set(prev)
      next.has(n) ? next.delete(n) : next.add(n)
      return next
    })
  }

  function markDone(n: number) {
    setDoneSteps(prev => new Set([...prev, n]))
  }

  function stepState(n: number): 'active' | 'done' {
    return doneSteps.has(n) ? 'done' : 'active'
  }

  function blockState(n: number): LineState {
    if (doneSteps.has(n)) return 'done'
    const allPrev = [1,2,3,4,5,6].filter(x => x < n).every(x => doneSteps.has(x))
    return allPrev ? 'active' : 'pending'
  }

  const needsLanding = continueBranch === 'НЕТ — выбрать площадку для посадки'

  return (
    <div style={{ maxWidth: '480px', margin: '0 auto', paddingBottom: '60px' }}>

      <div style={{
        padding: '20px 16px 16px',
        borderBottom: '1px solid var(--border)',
        position: 'sticky', top: 0,
        background: 'var(--bg)', zIndex: 10,
      }}>
        <p style={{ margin: '0 0 2px', fontSize: '12px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-2)' }}>
          3.3 · Ми-171А3
        </p>
        <h1 style={{ margin: 0, fontSize: '18px', fontWeight: 700, lineHeight: '24px', color: 'var(--text)' }}>
          Отказ одного двигателя в полёте
        </h1>
      </div>

      <div style={{
        margin: '16px',
        borderRadius: '12px',
        border: '1px solid var(--border)',
        background: 'var(--panel)',
        overflow: 'hidden',
      }}>

        <SystemState
          title="Признаки отказа"
          indicators={[
            { label: 'ОТКАЗ ДВ', state: 'fire' },
            { label: 'ТГТ ВЫСОКАЯ', state: 'warning' },
            { label: 'ЧО МАЛА', state: 'warning' },
            { label: 'ДАВ МАСЛА', state: 'fire' },
          ]}
        />

        <Warning text="При внезапном отказе двигателя возникает разворачивающий момент. Немедленно скорректировать педалями, сохранить контроль над вертолётом." />

        {/* Block 1: Step 1 + Illustration + Branch (answer = auto-advance) */}
        <StepBlock id="block-1" state={blockState(1)} isFirst>
          <div onClick={() => toggleStep(1)} style={{ cursor: 'pointer' }}>
            <Step number={1} text="Проверить на МФИ параметры обоих двигателей — определить отказавший" role="КВС" state={stepState(1)} noBorder />
          </div>
          <Illustration src={svgMfd} />
          <Indented>
            <Branch
              embedded
              condition="Какой двигатель отказал?"
              branches={[
                { cond: 'Левый двигатель', action: 'Левый РУД — установить в СТОП', type: 'option' },
                { cond: 'Правый двигатель', action: 'Правый РУД — установить в СТОП', type: 'option' },
              ]}
              selected={doneBranch}
              onSelect={(c) => { setDoneBranch(c); markDone(1) }}
            />
          </Indented>
        </StepBlock>

        {/* Block 2 */}
        <StepBlock id="block-2" state={blockState(2)}>
          <div onClick={() => toggleStep(2)} style={{ cursor: 'pointer' }}>
            <Step number={2} text="Рычаг останова отказавшего двигателя — установить в положение СТОП" role="КВС" state={stepState(2)} noBorder />
          </div>
          <Illustration src={svgEngineCutoff} />
        </StepBlock>

        {/* Block 3 */}
        <StepBlock id="block-3" state={blockState(3)}>
          <div onClick={() => toggleStep(3)} style={{ cursor: 'pointer' }}>
            <Step number={3} text="Мощность работающего двигателя — увеличить до режима ЧР" role="КВС" state={stepState(3)} noBorder />
          </div>
          <Indented>
            <Caution text="Режим ЧР — не более 6 минут непрерывно. Превышение ведёт к неустранимому повреждению турбины." />
          </Indented>
        </StepBlock>

        {/* Block 4 */}
        <StepBlock id="block-4" state={blockState(4)}>
          <div onClick={() => toggleStep(4)} style={{ cursor: 'pointer' }}>
            <Step number={4} text="Скорость полёта — выдержать 120–140 км/ч, высоту не снижать" role="КВС" state={stepState(4)} noBorder />
          </div>
          <Illustration src={svgDescent} />
        </StepBlock>

        {/* Block 5: Step + Branch (answer = auto-advance) */}
        <StepBlock id="block-5" state={blockState(5)}>
          <div onClick={() => toggleStep(5)} style={{ cursor: 'pointer' }}>
            <Step number={5} text="Бортовые системы — проверить по МФИ: топливо, гидро, электро" role="ЛТХ / БОРТ" state={stepState(5)} noBorder />
          </div>
          <Indented>
            <Branch
              embedded
              condition="Возможно ли продолжение полёта до аэродрома?"
              branches={[
                { cond: 'ДА — следовать на ближайший аэродром', action: 'Доложить диспетчеру. Подготовиться к посадке с одним двигателем. Выпустить шасси заблаговременно.', type: 'yes' },
                { cond: 'НЕТ — выбрать площадку для посадки', action: 'Выбрать площадку по курсу. Выполнить вынужденную посадку.', type: 'no' },
              ]}
              selected={continueBranch}
              onSelect={(c) => { setContinueBranch(c); markDone(5) }}
            />
          </Indented>
        </StepBlock>

        {/* Block 6: conditional */}
        {needsLanding && (
          <StepBlock id="block-6" state={blockState(6)} isLast={!needsLanding}>
            <div onClick={() => toggleStep(6)} style={{ cursor: 'pointer' }}>
              <Step number={6} text="Выполнить посадку на выбранную площадку с одним работающим двигателем" role="КВС" state={stepState(6)} noBorder />
            </div>
            <Illustration src={svgLanding} />
          </StepBlock>
        )}

        <Note text="Скорость захода на посадку с одним двигателем: 100–120 км/ч. Посадочная скорость: 80–90 км/ч. Шасси выпустить до входа в глиссаду." />

      </div>
    </div>
  )
}
