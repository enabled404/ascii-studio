// Quick-Save Preset native <dialog> triggered by ⌘S / Ctrl+S or Stage Bar button.
// Shows live visual thumbnail, captured settings summary, and Update vs Save New actions.

import { useEffect, useId, useMemo, useRef, useState } from 'react'
import NativeDialog from './NativeDialog'
import { MODES } from '../catalog'
import type { SavedUserPreset, Settings } from '../types'
import type { StorageBackend } from '../engine/presets'

export interface QuickSavePresetDialogProps {
  open: boolean
  onClose: () => void
  settings: Settings
  previewThumb?: string
  activePreset: SavedUserPreset | null
  activePresetDirty: boolean
  storageBackend: StorageBackend
  onSaveNew: (name: string) => void
  onUpdateActive: (id: string) => void
  onCopyShareLink: () => void
}

export default function QuickSavePresetDialog({
  open,
  onClose,
  settings,
  previewThumb,
  activePreset,
  activePresetDirty,
  storageBackend,
  onSaveNew,
  onUpdateActive,
  onCopyShareLink,
}: QuickSavePresetDialogProps) {
  const titleId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const modeLabel = useMemo(
    () => MODES.find((m) => m.id === settings.mode)?.label ?? settings.mode,
    [settings.mode],
  )
  const activeFxCount = useMemo(
    () => Object.values(settings.fx).filter((f) => f?.enabled).length,
    [settings.fx],
  )
  const activeLayersCount = useMemo(
    () => (settings.layers ?? []).filter((l) => l.enabled).length,
    [settings.layers],
  )

  const defaultSuggestedName = activePreset
    ? `${activePreset.name} Copy`
    : `${modeLabel} · ${settings.cols}c`

  const [name, setName] = useState(defaultSuggestedName)

  useEffect(() => {
    if (open) {
      setName(defaultSuggestedName)
      requestAnimationFrame(() => {
        inputRef.current?.focus()
        inputRef.current?.select()
      })
    }
  }, [open, defaultSuggestedName])

  const submitSaveNew = () => {
    const clean = name.trim() || `${modeLabel} Look`
    onSaveNew(clean)
    onClose()
  }

  return (
    <NativeDialog
      open={open}
      onClose={onClose}
      ariaLabelledBy={titleId}
      className="quicksave-dialog"
    >
      <div className="quicksave-card">
        <div className="quicksave-head">
          <div>
            <h1 id={titleId}>Save Studio Preset</h1>
            <p className="muted" style={{ margin: '2px 0 0' }}>
              {storageBackend === 'memory'
                ? 'Storage blocked in this session — export JSON after saving.'
                : 'Stored locally with IndexedDB + instant cross-tab sync.'}
            </p>
          </div>
          <button
            type="button"
            className="btn small icon-btn"
            onClick={onClose}
            aria-label="Close save preset dialog"
          >
            ✕
          </button>
        </div>

        <div className="quicksave-preview-row">
          {previewThumb ? (
            <img
              src={previewThumb}
              alt="Live preview thumbnail of preset"
              className="quicksave-thumb"
              width={136}
              height={90}
            />
          ) : (
            <div
              className="quicksave-thumb quicksave-thumb-fallback"
              style={{ background: settings.bg, color: settings.fg }}
            >
              ▓▒░
            </div>
          )}
          <div className="quicksave-summary">
            <span className="quicksave-pill">{modeLabel}</span>
            <span className="quicksave-pill">{settings.cols} cols</span>
            <span className="quicksave-pill">{settings.colorMode}</span>
            {settings.charSet === 'custom' && <span className="quicksave-pill accent">Custom Ramp</span>}
            {activeFxCount > 0 && <span className="quicksave-pill accent">{activeFxCount} Post FX</span>}
            {settings.lightingEnabled && <span className="quicksave-pill accent">3D Lights</span>}
            {settings.lut !== 'none' && <span className="quicksave-pill">{settings.lut}</span>}
            {activeLayersCount > 0 && <span className="quicksave-pill">{activeLayersCount} Layers</span>}
          </div>
        </div>

        <label className="ctl" style={{ marginBottom: 4 }}>
          <span className="ctl-label">
            <span>Preset name</span>
            <b>{name.trim().length}/64</b>
          </span>
          <input
            ref={inputRef}
            className="text-input"
            value={name}
            maxLength={64}
            placeholder="e.g. Neon Matrix CRT…"
            aria-label="Quick save preset name"
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing || e.keyCode === 229) return
              if (e.key === 'Enter') {
                e.preventDefault()
                submitSaveNew()
              }
            }}
          />
        </label>

        <div className="quicksave-actions">
          <button
            type="button"
            className="btn small"
            onClick={() => {
              onCopyShareLink()
            }}
            title="Copy compact shareable URL for this look"
          >
            🔗 Copy Share Link
          </button>
          <div className="quicksave-actions-right">
            {activePreset && activePresetDirty && (
              <button
                type="button"
                className="btn small"
                onClick={() => {
                  onUpdateActive(activePreset.id)
                  onClose()
                }}
                title={`Overwrite "${activePreset.name}" with current look`}
              >
                ↻ Update &ldquo;{activePreset.name.slice(0, 18)}&rdquo;
              </button>
            )}
            <button type="button" className="btn small primary" onClick={submitSaveNew}>
              Save Preset
            </button>
          </div>
        </div>
      </div>
    </NativeDialog>
  )
}
