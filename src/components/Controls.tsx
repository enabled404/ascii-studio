import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'

export function Slider(props: {
  label: string
  value: number
  min: number
  max: number
  step?: number
  defaultValue?: number
  onChange: (v: number) => void
  format?: (v: number) => string
}) {
  const pct = props.max > props.min
    ? Math.min(100, Math.max(0, ((props.value - props.min) / (props.max - props.min)) * 100))
    : 0
  const isModified = props.defaultValue !== undefined && Math.abs(props.value - props.defaultValue) > 1e-6

  const resetToDefault = () => {
    if (props.defaultValue !== undefined) props.onChange(props.defaultValue)
  }

  return (
    <label className="ctl">
      <span className="ctl-label">
        <span
          className={props.defaultValue !== undefined ? 'ctl-label-resettable' : undefined}
          title={props.defaultValue !== undefined ? 'Double-click to reset to default' : undefined}
          onDoubleClick={(e) => {
            if (props.defaultValue !== undefined) {
              e.preventDefault()
              resetToDefault()
            }
          }}
        >
          {props.label}
        </span>
        <span className="ctl-value-group">
          {isModified && (
            <button
              type="button"
              className="ctl-reset-dot"
              onClick={(e) => {
                e.preventDefault()
                resetToDefault()
              }}
              title={`Reset ${props.label} to default`}
              aria-label={`Reset ${props.label} to default`}
            >
              ↺
            </button>
          )}
          <b>{props.format ? props.format(props.value) : props.value}</b>
        </span>
      </span>
      <input
        type="range"
        className="pro-range"
        style={{ '--pct': `${pct.toFixed(1)}%` } as CSSProperties}
        min={props.min}
        max={props.max}
        step={props.step ?? 1}
        value={props.value}
        aria-valuetext={props.format ? props.format(props.value) : undefined}
        onChange={(e) => props.onChange(Number(e.target.value))}
        onDoubleClick={props.defaultValue !== undefined ? resetToDefault : undefined}
      />
    </label>
  )
}

export function Toggle(props: {
  label: string
  checked: boolean
  onChange: (v: boolean) => void
  hint?: string
}) {
  return (
    <label className="toggle">
      <input type="checkbox" checked={props.checked} onChange={(e) => props.onChange(e.target.checked)} />
      <span className="toggle-track" />
      <span className="toggle-label">
        <span>{props.label}</span>
        {props.hint && <small>{props.hint}</small>}
      </span>
    </label>
  )
}

export function Select(props: {
  label: string
  value: string
  options: { value: string; label: string }[]
  onChange: (v: string) => void
}) {
  return (
    <label className="ctl">
      <span className="ctl-label"><span>{props.label}</span></span>
      <select value={props.value} onChange={(e) => props.onChange(e.target.value)}>
        {props.options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </label>
  )
}

function normalizeHexColor(raw: string): string | null {
  const s = raw.trim()
  if (/^#[0-9a-fA-F]{6}$/.test(s)) return s.toLowerCase()
  if (/^[0-9a-fA-F]{6}$/.test(s)) return `#${s.toLowerCase()}`
  if (/^#?[0-9a-fA-F]{3}$/.test(s)) {
    const h = s.startsWith('#') ? s.slice(1) : s
    return `#${h[0]}${h[0]}${h[1]}${h[1]}${h[2]}${h[2]}`.toLowerCase()
  }
  return null
}

export function ColorInput(props: {
  label: string
  value: string
  onChange: (v: string) => void
}) {
  const safePickerValue = normalizeHexColor(props.value) ?? '#000000'
  const [hexDraft, setHexDraft] = useState(props.value)

  useEffect(() => {
    setHexDraft(props.value)
  }, [props.value])

  return (
    <div className="ctl">
      <span className="ctl-label"><span>{props.label}</span></span>
      <span className="color-row">
        <input
          type="color"
          value={safePickerValue}
          aria-label={`${props.label} color picker`}
          onChange={(e) => props.onChange(e.target.value)}
        />
        <input
          type="text"
          className="color-hex-input"
          value={hexDraft}
          maxLength={9}
          spellCheck={false}
          aria-label={`${props.label} hex value`}
          onChange={(e) => {
            const v = e.target.value
            setHexDraft(v)
            const norm = normalizeHexColor(v)
            if (norm) props.onChange(norm)
          }}
          onBlur={() => {
            const norm = normalizeHexColor(hexDraft)
            if (norm) {
              props.onChange(norm)
              setHexDraft(norm)
            } else {
              setHexDraft(props.value)
            }
          }}
        />
      </span>
    </div>
  )
}

export function Section(props: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <section className="panel-section">
      <div className="panel-section-head">
        <h3>{props.title}</h3>
        {props.action}
      </div>
      {props.children}
    </section>
  )
}
