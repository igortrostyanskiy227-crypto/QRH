import { useState } from 'react'
import { Step } from '../components/widgets/Step'
import { Branch } from '../components/widgets/Branch'
import { SystemState } from '../components/widgets/SystemState'
import { Warning } from '../components/widgets/Warning'
import { Caution } from '../components/widgets/Caution'
import { Note } from '../components/widgets/Note'

import svgDescent     from '../assets/illustrations/Вертолёт снижается (КВС — перевести на снижение).svg'
import svgAutoFire    from '../assets/illustrations/Автоматика пожаротушения сработала (СППЗ).svg'
import svgManualFire  from '../assets/illustrations/Включить вручную 1-ю очередь пожаротушения (кнопка на пульте СППЗ).svg'
import svgCutoff      from '../assets/illustrations/Горящий двигатель аварийно выключить (вниз).svg'
import svgFireCheck   from '../assets/illustrations/Индикация пожара — горят оба табло (ЛЕВ + ПРАВ ДВИГ ПОЖАР).svg'
import svgLanding     from '../assets/illustrations/Посадка на выбранную площадку (аварийная посадка).svg'
import svgPowerOff    from '../assets/illustrations/Обесточивание вертолёта (аварийное).svg'
import svgEvacuate    from '../assets/illustrations/Покинуть вертолёт.svg'

const LINE_X = 29
const INDENT = 58

type LineState = 'active' | 'done' | 'pending'
const lineColor: Record<LineState, string> = {
  active:  'var(--accent)',
  done:    'rgba(49,201,90,0.35)',
  pending: 'rgba(255,255,255,0.08)',
}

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

function Indented({ children }: { children: React.ReactNode }) {
  return <div style={{ marginLeft: INDENT, marginRight: '12px', marginBottom: '4px' }}>{children}</div>
}

function StepBlock({ id, state, isFirst, isLast, children }: {
  id: string; state: LineState; isFirst?: boolean; isLast?: boolean; children: React.ReactNode
}) {
  const BLOCK_GAP = 28
  return (
    <div id={id} style={{ position: 'relative', paddingBottom: isLast ? 0 : BLOCK_GAP }}>
      <div style={{
        position: 'absolute', left: `${LINE_X}px`,
        top: isFirst ? '42px' : 0,
        bottom: isLast ? 'calc(100% - 42px)' : 0,
        width: '2px', background: lineColor[state],
        transition: 'background 300ms', zIndex: 0, pointerEvents: 'none',
      }} />
      <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
    </div>
  )
}

export function EngineFire() {
  const [done, setDone] = useState<Set<number>>(new Set())
  const [branchAuto,     setBranchAuto]     = useState<string | null>(null) // сработала ли автоматика?
  const [branchFire5s,   setBranchFire5s]   = useState<string | null>(null) // пожар через 5 сек?
  const [branchLanding,  setBranchLanding]  = useState<string | null>(null) // посадка необходима?

  const mark    = (n: number) => setDone(p => new Set([...p, n]))
  const toggle  = (n: number) => setDone(p => { const s = new Set(p); s.has(n) ? s.delete(n) : s.add(n); return s })
  const isDone  = (n: number) => done.has(n)
  const ss      = (n: number): 'active' | 'done' => isDone(n) ? 'done' : 'active'

  const autoFailed      = branchAuto     === 'НЕТ — не сработала'
  const fireStillOn     = branchFire5s   === 'НЕТ — пожар не ликвидирован'
  const needsLanding    = branchLanding  === 'ДА — выполнить посадку'

  // Block is done if its step(s) are marked + branch (if any) is answered
  const bState = (stepN: number, branchAnswered = true): LineState => {
    if (isDone(stepN) && branchAnswered) return 'done'
    if (isDone(stepN) && !branchAnswered) return 'active'  // step done but branch pending
    return 'active'
  }

  return (
    <div style={{ maxWidth: '480px', margin: '0 auto', paddingBottom: '60px' }}>

      <div style={{
        padding: '20px 16px 16px', borderBottom: '1px solid var(--border)',
        position: 'sticky', top: 0, background: 'var(--bg)', zIndex: 10,
      }}>
        <p style={{ margin: '0 0 2px', fontSize: '12px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-2)' }}>
          3.2.2 · Ми-171А3
        </p>
        <h1 style={{ margin: 0, fontSize: '18px', fontWeight: 700, lineHeight: '24px', color: 'var(--text)' }}>
          Пожар в отсеке двигателя
        </h1>
      </div>

      <div style={{ margin: '16px', borderRadius: '12px', border: '1px solid var(--border)', background: 'var(--panel)', overflow: 'hidden' }}>

        {/* Признаки */}
        <SystemState
          title="Признаки"
          indicators={[
            { label: 'ЛЕВ ДВИГ ПОЖАР',  state: 'fire' },
            { label: 'ПРАВ ДВИГ ПОЖАР', state: 'fire' },
            { label: 'МФИ СООБЩЕНИЕ',   state: 'warning' },
            { label: 'ДЫМ / ГАРЬ',      state: 'warning' },
          ]}
        />

        {/* Предупреждение — вне шаговых блоков → полная ширина */}
        <Warning text="При не ликвидированном пожаре после 2-й очереди — выполнить посадку на выбранную площадку." />

        {/* Примечания — вне шаговых блоков → полная ширина */}
        <Note text="При срабатывании СППЗ: на МФИ — «ОЧЕРЕДЬ 1(2) СППЗ СРАБОТАЛА», загорается табло «ОЧЕРЕДЬ 1(2)». Ложное срабатывание даёт аналогичную индикацию." />

        {/* ── НЕМЕДЛЕННО ── */}

        {/* Блок 1 */}
        <StepBlock id="b1" state={isDone(1) ? 'done' : 'active'} isFirst>
          <div onClick={() => toggle(1)} style={{ cursor: 'pointer' }}>
            <Step number={1} text="КВС перевести вертолёт на снижение" state={ss(1)} noBorder />
          </div>
          <Illustration src={svgDescent} />
        </StepBlock>

        {/* Блок 2: СППЗ сработала? */}
        <StepBlock id="b2" state={bState(2, branchAuto !== null)}>
          <div onClick={() => toggle(2)} style={{ cursor: 'pointer' }}>
            <Step number={2} text="Убедиться в срабатывании 1-й очереди пожаротушения СППЗ" state={ss(2)} noBorder />
          </div>
          <Illustration src={svgAutoFire} />
          <Indented>
            <Branch
              embedded
              condition="Автоматика 1-й очереди СППЗ сработала?"
              branches={[
                { cond: 'ДА — сработала', action: 'Продолжить. Перейти к шагу 3.', type: 'yes' },
                { cond: 'НЕТ — не сработала', action: 'Включить 1-ю очередь СППЗ вручную (шаг 3).', type: 'no' },
              ]}
              selected={branchAuto}
              onSelect={(c) => { setBranchAuto(c); mark(2) }}
            />
          </Indented>
        </StepBlock>

        {/* Блок 3 (условный) */}
        {autoFailed && (
          <StepBlock id="b3" state={isDone(3) ? 'done' : 'active'}>
            <div onClick={() => toggle(3)} style={{ cursor: 'pointer' }}>
              <Step number={3} text="Включить 1-ю очередь СППЗ вручную — кнопка «ОЧЕРЕДЬ 1» на пульте СППЗ" state={ss(3)} noBorder />
            </div>
            <Illustration src={svgManualFire} />
            <Indented>
              <Note text="На МФИ отображается: «ВКЛЮЧИ ВРУЧНУЮ ОЧЕРЕДЬ 1». КСС: «Включи вручную первую очередь»." />
            </Indented>
          </StepBlock>
        )}

        {/* Блок 4 */}
        <StepBlock id="b4" state={isDone(4) ? 'done' : 'active'}>
          <div onClick={() => toggle(4)} style={{ cursor: 'pointer' }}>
            <Step number={4} text="Отказавший двигатель — аварийно выключить" state={ss(4)} noBorder />
          </div>
          <Illustration src={svgCutoff} />
        </StepBlock>

        {/* ── ПОСЛЕ ВЫКЛЮЧЕНИЯ ДВИГАТЕЛЯ ── */}

        {/* Блок 5 */}
        <StepBlock id="b5" state={isDone(5) ? 'done' : 'active'}>
          <div onClick={() => toggle(5)} style={{ cursor: 'pointer' }}>
            <Step number={5} text="Выключить: топливный насос отказавшего двигателя, ПОС двигателя" state={ss(5)} noBorder />
          </div>
        </StepBlock>

        {/* Блок 6 */}
        <StepBlock id="b6" state={isDone(6) ? 'done' : 'active'}>
          <div onClick={() => toggle(6)} style={{ cursor: 'pointer' }}>
            <Step number={6} text="Переключатель ОТБОР ДВИГ+ВСУ — установить в нейтраль" state={ss(6)} noBorder />
          </div>
        </StepBlock>

        {/* ── КОНТРОЛЬ ЧЕРЕЗ 5 СЕКУНД ── */}

        {/* Блок 7 */}
        <StepBlock id="b7" state={bState(7, branchFire5s !== null)}>
          <div onClick={() => toggle(7)} style={{ cursor: 'pointer' }}>
            <Step number={7} text="Через 5 секунд — проверить индикацию пожара на ППЗ и МФИ" state={ss(7)} noBorder />
          </div>
          <Illustration src={svgFireCheck} />
          <Indented>
            <Branch
              embedded
              condition="Пожар ликвидирован?"
              branches={[
                { cond: 'ДА — табло ПОЖАР погасло', action: 'Пожар ликвидирован. Перейти к шагу 8.', type: 'yes' },
                { cond: 'НЕТ — пожар не ликвидирован', action: 'Включить 2-ю очередь СППЗ вручную (шаг 7а).', type: 'no' },
              ]}
              selected={branchFire5s}
              onSelect={(c) => { setBranchFire5s(c); mark(7) }}
            />
          </Indented>
        </StepBlock>

        {/* Блок 7а (условный) */}
        {fireStillOn && (
          <StepBlock id="b7a" state={isDone(71) ? 'done' : 'active'}>
            <div onClick={() => toggle(71)} style={{ cursor: 'pointer' }}>
              <Step number={8} text="Включить 2-ю очередь СППЗ вручную — кнопка «ОЧЕРЕДЬ 2» на пульте СППЗ" state={ss(71)} noBorder />
            </div>
            <Illustration src={svgManualFire} />
          </StepBlock>
        )}

        {/* ── ДАЛЬНЕЙШИЕ ДЕЙСТВИЯ ── */}

        {/* Блок 8 */}
        <StepBlock id="b8" state={isDone(8) ? 'done' : 'active'}>
          <div onClick={() => toggle(8)} style={{ cursor: 'pointer' }}>
            <Step number={9} text="Действовать по QRH — «Отказ одного двигателя в полёте» (п. 3.3)" state={ss(8)} noBorder />
          </div>
          <Indented>
            <Note text="Одновременно контролировать индикацию пожара. При успешном тушении: табло «ПОЖАР» гаснет, сообщение на МФИ исчезает." />
          </Indented>
        </StepBlock>

        {/* ── РЕШЕНИЕ О ПОСАДКЕ ── */}

        <StepBlock id="b-landing-decision" state={branchLanding !== null ? 'done' : 'active'}>
          <Indented>
            <Branch
              embedded
              condition="Посадка необходима?"
              branches={[
                { cond: 'ДА — выполнить посадку', action: 'Пожар не ликвидирован или потушен только 2-й очередью. Выполнить посадку на выбранную площадку.', type: 'yes' },
                { cond: 'НЕТ — продолжить полёт', action: 'Пожар ликвидирован 1-й очередью. Продолжить одиночный полёт.', type: 'no' },
              ]}
              selected={branchLanding}
              onSelect={(c) => setBranchLanding(c)}
            />
          </Indented>
        </StepBlock>

        {/* ── ПОСАДКА И ПОСЛЕ (условные) ── */}

        {needsLanding && (
          <>
            <StepBlock id="b9" state={isDone(9) ? 'done' : 'active'}>
              <div onClick={() => toggle(9)} style={{ cursor: 'pointer' }}>
                <Step number={10} text="Выполнить посадку на выбранную площадку" state={ss(9)} noBorder />
              </div>
              <Illustration src={svgLanding} />
            </StepBlock>

            <StepBlock id="b10" state={isDone(10) ? 'done' : 'active'}>
              <div onClick={() => toggle(10)} style={{ cursor: 'pointer' }}>
                <Step number={11} text="Работающий двигатель — аварийно выключить" state={ss(10)} noBorder />
              </div>
            </StepBlock>

            <StepBlock id="b11" state={isDone(11) ? 'done' : 'active'}>
              <div onClick={() => toggle(11)} style={{ cursor: 'pointer' }}>
                <Step number={12} text="Вертолёт — обесточить" state={ss(11)} noBorder />
              </div>
              <Illustration src={svgPowerOff} />
            </StepBlock>

            <StepBlock id="b12" state={isDone(12) ? 'done' : 'active'} isLast>
              <div onClick={() => toggle(12)} style={{ cursor: 'pointer' }}>
                <Step number={13} text="Экипаж — покинуть вертолёт" state={ss(12)} noBorder />
              </div>
              <Illustration src={svgEvacuate} />
            </StepBlock>
          </>
        )}

      </div>
    </div>
  )
}
