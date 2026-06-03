import { writeFileSync, mkdirSync } from 'fs'
import { join } from 'path'

const API_KEY = 'sk_live_McrPwjwVm1dhK5gAGhepfC'
const API_URL = 'https://api.quiver.ai/v1/svgs/generations'

const STYLE = `Style: flat vector SVG illustration, dark background #1A1F2E, white and light gray (#E6EDF3) line art,
minimal geometric shapes, technical aviation schematic aesthetic, no gradients, no textures,
clean strokes 2px, transparent inner fills, accent color #2D78FF for highlights and arrows,
danger elements in #FF3B30, warning elements in #FFB020, success/positive in #31C95A.
No text labels. No shadows. Simple iconic composition centered on dark background.
Output: single SVG, viewBox 0 0 300 200.`

const PROMPTS = [
  {
    id: 'step-01-descent',
    prompt: `Flat vector SVG of a helicopter (Mi-171 side profile) in a nose-down descent attitude,
angled approximately 15 degrees downward. Large green arrow (#31C95A) pointing diagonally
down-left beneath the fuselage indicating descent direction. Rotor blades slightly swept back.
Minimal strokes, white line art on dark background #1A1F2E. Clean schematic style.
No text. No ground. No horizon line.`,
  },
  {
    id: 'step-02-auto-fire',
    prompt: `Flat vector SVG of a fire suppression cylinder/bottle (round pressure vessel with valve and
nozzle on top). Green checkmark (#31C95A) overlaid in the upper-right corner of the vessel.
Small burst/spray lines radiating from nozzle tip in green. Minimal white line art,
dark background #1A1F2E. Technical schematic style. No text.`,
  },
  {
    id: 'step-03-manual-fire',
    prompt: `Flat vector SVG of a rectangular control panel (ППЗ / fire suppression panel) with two
large square buttons labeled with numbers (show as abstract squares, not text).
Left button glowing red (#FF3B30) with a cursor/finger pointer icon pressing it.
Right button dark/inactive. Panel has simple indicator lights above each button.
White line art, dark background #1A1F2E. Minimal aviation cockpit panel aesthetic.`,
  },
  {
    id: 'step-04-engine-cutoff',
    prompt: `Flat vector SVG of an engine cutoff lever / throttle handle in a cockpit overhead panel.
Lever is in the DOWN / OFF position. Red warning stripe pattern on the lever grip
(diagonal red and dark stripes). Arrow showing downward pull motion (#FF3B30).
Simple geometric panel surround. White line art on dark background #1A1F2E.
No text. Schematic aviation style.`,
  },
  {
    id: 'step-05-fire-indicators',
    prompt: `Flat vector SVG of two rectangular warning annunciator lights / indicator panels
side by side. Both panels filled with pulsing red glow (#FF3B30). Each panel has
abstract rectangular slot proportions (wider than tall). Radiant glow lines
around both panels suggesting active alarm state. White panel borders.
Dark background #1A1F2E. No text inside panels. Minimal flat design.`,
  },
  {
    id: 'step-06-mfd',
    prompt: `Flat vector SVG of a rectangular MFD (multi-function display) screen, slightly
rounded corners. Screen shows a simplified warning message layout: one wide
red bar (#FF3B30) at top, two lines of abstract horizontal text placeholder
rectangles below in white/gray. Screen has a thin bezel frame.
Blue accent (#2D78FF) glow on screen edge. Dark background #1A1F2E.
Schematic cockpit display style. No real text.`,
  },
  {
    id: 'step-07-apu',
    prompt: `Flat vector SVG of a round APU start switch/button on a panel. Button face has
a simple power-on symbol (circle with line at top) in white. Blue (#2D78FF) glow
ring around the button indicating it is being activated. Panel surround with two
small indicator lights above the button (one green, one dark). White line art.
Dark background #1A1F2E. Minimal aviation switch panel aesthetic.`,
  },
  {
    id: 'step-08-landing',
    prompt: `Flat vector SVG of a helicopter (Mi-171 side silhouette) in landing flare attitude —
slightly nose-up, landing gear extended. Below the helicopter, a simple flat ground
line with a green landing zone rectangle/marker (#31C95A) outlined on it.
Large green downward arrow above the helicopter pointing to the landing zone.
White line art on dark background #1A1F2E. No trees, no buildings. Minimal.`,
  },
  {
    id: 'step-09-power-off',
    prompt: `Flat vector SVG of an electrical bus bar diagram — simplified: one horizontal bar
with 4–5 vertical lines dropping down from it (representing circuits/breakers).
A large red X (#FF3B30) or slash across the entire bus bar indicating
power cutoff. Lightning bolt symbol above the bar (white). Dark background #1A1F2E.
Flat schematic electrical diagram style.`,
  },
  {
    id: 'step-10-evacuation',
    prompt: `Flat vector SVG of a simplified helicopter door outline (side door, rectangular with
rounded corners) shown open at 90 degrees. A simplified human figure silhouette
(minimal stick-figure proportions) stepping out through the door opening.
Arrow pointing away from the aircraft (#31C95A). White line art.
Dark background #1A1F2E. Clean minimal evacuation icon style.`,
  },
  {
    id: 'state-s1-engine-fire',
    prompt: `Flat vector SVG of a simplified turboshaft engine cylinder (left side), viewed from
3/4 front. Red flame icon (#FF3B30) rising from engine body. Pulsing red glow
rings around the engine silhouette. Small circular indicator badge top-right
filled red. White line art base shapes. Dark background #1A1F2E.`,
  },
  {
    id: 'state-s2-hydraulics',
    prompt: `Flat vector SVG of a hydraulic pressure gauge — circular dial, white ring,
needle pointing to the low/red zone (left quarter of dial). Red warning arc
in the danger zone (#FF3B30), green arc in normal zone (#31C95A).
Simple schematic gauge with no numeric labels. Center pointer needle white.
Dark background #1A1F2E.`,
  },
  {
    id: 'state-s3-fuel',
    prompt: `Flat vector SVG of a simplified fuel tank cross-section (rectangular with rounded
bottom, like a fuel cell). Tank is approximately 3/4 full — fill level shown as
a horizontal line with the area below it in semi-transparent green (#31C95A, low opacity).
Small fuel drop icon above tank in white. Green checkmark badge (#31C95A) top right.
White line art. Dark background #1A1F2E.`,
  },
  {
    id: 'state-s4-electrical',
    prompt: `Flat vector SVG of a battery / electrical symbol: a simplified battery block
with positive/negative terminals on top. Large lightning bolt symbol (#FFB020)
overlapping the battery. Red X badge (#FF3B30) in top-right corner.
White rectangular battery body with terminal stubs. Dark background #1A1F2E.
Flat minimal schematic.`,
  },
]

async function generate(id, prompt) {
  console.log(`  Generating ${id}...`)
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'arrow-1.1',
      prompt: prompt,
      instructions: STYLE,
      n: 1,
      stream: false,
    }),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`${res.status} ${err}`)
  }

  return res.json()
}

function extractSvg(data) {
  // Try common response shapes
  if (data?.data?.[0]?.svg) return data.data[0].svg
  if (data?.data?.[0]?.content) return data.data[0].content
  if (data?.svg) return data.svg
  if (data?.choices?.[0]?.message?.content) return data.choices[0].message.content
  // Fallback: return raw JSON for inspection
  return JSON.stringify(data, null, 2)
}

const outDir = join('/Users/igortrostanskiy/Documents/Playground/qrh-widgets/src/assets/illustrations')
mkdirSync(outDir, { recursive: true })

console.log(`\nGenerating ${PROMPTS.length} illustrations...\n`)

let ok = 0, fail = 0

for (const { id, prompt } of PROMPTS) {
  try {
    const data = await generate(id, prompt)
    const svg = extractSvg(data)
    const outPath = join(outDir, `${id}.svg`)
    writeFileSync(outPath, svg, 'utf8')
    console.log(`  ✓ ${id}`)
    ok++
  } catch (e) {
    console.error(`  ✗ ${id}: ${e.message}`)
    fail++
  }
  // Small delay to be gentle on the API
  await new Promise(r => setTimeout(r, 300))
}

console.log(`\nDone: ${ok} generated, ${fail} failed`)
console.log(`Output: ${outDir}`)
