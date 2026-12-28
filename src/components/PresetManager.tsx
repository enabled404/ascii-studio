// First-class Preset Manager panel: visual thumbnails, active/modified tracking,
// inline rename, update-in-place, duplicate, per-preset compact share links,
// JSON pack import/export, storage health indicator, and curated recipes.

import { useEffect, useMemo, useRef, useState } from 'react'
import { MODES, RECIPES } from '../catalog'
import { Section } from './Controls'
import type { Recipe, SavedUserPreset, Settings } from '../types'
import {
  buildPresetsExportJson,
  type StorageBackend,
} from '../engine/presets'
import { copyTextToClipboard, downloadText, shareLink } from '../engine/exporters'

export interface PresetManagerProps {
  userPresets: SavedUserPreset[]
  activePresetId: string | null
  activePresetDirty: boolean
  storageBackend: StorageBackend
  storageError: string | null
  presetNameInput: string
  onPresetNameInputChange: (val: string) => void
  onSaveNewPreset: (name?: string) => void
  onUpdatePreset: (id: string) => void
  onApplyUserPreset: (id: string) => void
  onRenameUserPreset: (id: string, newName: string) => void
  onDuplicateUserPreset: (id: string) => void
  onDeleteUserPreset: (id: string) => void
  onExportAllPresets: () => void
  onTriggerImportPresets: () => void
  recipeCode: string
  onRecipeCodeChange: (val: string) => void
  onLoadRecipeCode: () => void
  onSaveRecipeCodeAsPreset: () => void
  onApplyRecipe: (id: string) => void
  onCopyCurrentShareLink: () => void
  onShowToast: (msg: string) => void
}

const MODE_LABEL_MAP: Record<string, string> = Object.fromEntries(MODES.map((m) => [m.id, m.label]))

function countActiveFx(s: Settings): number {
  let n = 0
  for (const v of Object.values(s.fx)) {
    if (v?.enabled) n++
  }
  return n
}

function formatRelativeTime(ts: number): string {
  const diff = Math.max(0, Date.now() - ts)
  const sec = Math.floor(diff / 1000)
  if (sec < 45) return 'Just now'
  const min = Math.floor(sec / 60)
  if (min < 60) return `${min}m ago`
  const hr = Math.floor(min / 60)
  if (hr < 24) return `${hr}h ago`
  const days = Math.floor(hr / 24)
  if (days < 30) return `${days}d ago`
  return new Date(ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

function storageStatusMeta(backend: StorageBackend, err: string | null): { label: string; tone: 'ok' | 'warn'; title: string } {
  if (backend === 'indexeddb+localstorage' || backend === 'indexeddb') {
    return {
      label: 'Stored locally · IndexedDB',
      tone: 'ok',
      title: 'Presets and preview thumbnails persist safely in IndexedDB with automatic cross-tab sync.',
    }
  }
  if (backend === 'localstorage') {
    return {
      label: 'Stored locally · Browser Storage',
      tone: 'ok',
      title: 'Presets persist locally in browser storage across reloads.',
    }
  }
  return {
    label: 'Session-only (storage blocked)',
    tone: 'warn',
    title: err || 'Private browsing or storage quota blocked local saves. Export a JSON backup to keep presets.',
  }
}

export default function PresetManager({
  userPresets,
  activePresetId,
  activePresetDirty,
  storageBackend,
  storageError,
  presetNameInput,
  onPresetNameInputChange,
  onSaveNewPreset,
  onUpdatePreset,
  onApplyUserPreset,
  onRenameUserPreset,
  onDuplicateUserPreset,
  onDeleteUserPreset,
  onExportAllPresets,
  onTriggerImportPresets,
  recipeCode,
  onRecipeCodeChange,
  onLoadRecipeCode,
  onSaveRecipeCodeAsPreset,
  onApplyRecipe,
  onCopyCurrentShareLink,
  onShowToast,
}: PresetManagerProps) {
  const [presetFilter, setPresetFilter] = useState('')
  const [recipeFilter, setRecipeFilter] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingDraft, setEditingDraft] = useState('')
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const copyTimerRef = useRef<number | null>(null)
  const renameInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (editingId) {
      requestAnimationFrame(() => {
        renameInputRef.current?.focus()
        renameInputRef.current?.select()
      })
    }
  }, [editingId])

  useEffect(() => () => {
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current)
  }, [])

  const activePreset = useMemo(
    () => userPresets.find((p) => p.id === activePresetId) ?? null,
    [userPresets, activePresetId],
  )

  const filteredPresets = useMemo(() => {
    const q = presetFilter.trim().toLowerCase()
    if (!q) return userPresets
    return userPresets.filter((p) => {
      const modeLabel = (MODE_LABEL_MAP[p.settings.mode] ?? p.settings.mode).toLowerCase()
      return p.name.toLowerCase().includes(q) || modeLabel.includes(q) || p.settings.lut.toLowerCase().includes(q)
    })
  }, [userPresets, presetFilter])

  const filteredRecipes = useMemo(() => {
    const q = recipeFilter.trim().toLowerCase()
    if (!q) return RECIPES
    return RECIPES.filter((r) => `${r.name} ${r.desc} ${r.id}`.toLowerCase().includes(q))
  }, [recipeFilter])

  const statusMeta = storageStatusMeta(storageBackend, storageError)

  const commitRename = (id: string) => {
    const clean = editingDraft.trim()
    setEditingId(null)
    if (clean) onRenameUserPreset(id, clean)
  }

  const handleCopyPresetLink = async (preset: SavedUserPreset) => {
    try {
      const url = shareLink(preset.settings)
      await copyTextToClipboard(url)
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current)
      setCopiedId(preset.id)
      copyTimerRef.current = window.setTimeout(() => setCopiedId(null), 1800)
      onShowToast(`Share link copied for "${preset.name}"`)
    } catch {
      onShowToast('Clipboard blocked — export JSON instead')
    }
  }

  const handleDownloadSingle = (preset: SavedUserPreset) => {
    const slug = preset.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'preset'
    downloadText(buildPresetsExportJson([preset]), `ascii-preset-${slug}.json`, 'application/json')
    onShowToast(`Downloaded "${preset.name}" (.json)`)
  }

  return (
    <div className="tab-body">
      <Section
        title={`My Saved Presets (${userPresets.length})`}
        action={
          <span
            className={`storage-pill storage-pill-${statusMeta.tone}`}
            title={statusMeta.title}
          >
            <span className="storage-dot" aria-hidden="true" />
            {statusMeta.label}
          </span>
        }
      >
        <p className="muted" style={{ marginBottom: 8 }}>
          Save your full look (style, custom ramp, 3D lights, LUT, shaders &amp; layers). Press <kbd className="inline-kbd">⌘S</kbd> anytime to quick-save, or drop a <code>.json</code> file onto the canvas.
        </p>

        {storageBackend === 'memory' && (
          <div className="preset-storage-warn" role="alert">
            <span>Browser storage is restricted in this session (e.g. Private Mode). Export JSON to keep your presets permanently.</span>
            {userPresets.length > 0 && (
              <button type="button" className="btn small" onClick={onExportAllPresets}>
                ⬇ Backup JSON
              </button>
            )}
          </div>
        )}

        {activePreset && (
          <div className={`active-preset-banner ${activePresetDirty ? 'dirty' : 'clean'}`}>
            <div className="active-preset-meta">
              <span className="active-preset-dot" aria-hidden="true" />
              <div className="active-preset-text">
                <strong>{activePreset.name}</strong>
                <small>{activePresetDirty ? 'Unsaved tweaks' : 'Active preset'}</small>
              </div>
            </div>
            {activePresetDirty && (
              <button
                type="button"
                className="btn small primary"
                onClick={() => onUpdatePreset(activePreset.id)}
                title={`Overwrite "${activePreset.name}" with current Studio settings`}
              >
                ↻ Update
              </button>
            )}
          </div>
        )}

        <div className="preset-save-row">
          <input
            className="text-input"
            value={presetNameInput}
            onChange={(e) => onPresetNameInputChange(e.target.value)}
            placeholder="Preset name (e.g. CRT Neon)…"
            aria-label="Custom preset name"
            maxLength={64}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing || e.keyCode === 229) return
              if (e.key === 'Enter') {
                e.preventDefault()
                onSaveNewPreset()
              }
            }}
          />
          <button
            type="button"
            className="btn small primary"
            onClick={() => onSaveNewPreset()}
            title="Save current Studio look as a preset (⌘S)"
          >
            + Save
          </button>
        </div>

        {userPresets.length >= 4 && (
          <input
            type="search"
            className="text-input preset-filter-input"
            value={presetFilter}
            onChange={(e) => setPresetFilter(e.target.value)}
            placeholder="Filter saved presets…"
            aria-label="Filter saved presets"
          />
        )}

        {userPresets.length === 0 ? (
          <div className="preset-empty-card">
            <span className="preset-empty-icon" aria-hidden="true">✦</span>
            <div>
              <strong>No saved presets yet</strong>
              <p className="muted">Dial in a style, color grade, or shader combo and click <b>+ Save</b> (or press <kbd className="inline-kbd">⌘S</kbd>) to keep it with a live visual thumbnail.</p>
            </div>
          </div>
        ) : filteredPresets.length === 0 ? (
          <p className="muted" style={{ margin: '6px 0 10px' }}>No saved presets match &ldquo;{presetFilter}&rdquo;.</p>
        ) : (
          <div className="user-preset-list">
            {filteredPresets.map((p) => {
              const isActive = p.id === activePresetId
              const isEditing = editingId === p.id
              const fxCount = countActiveFx(p.settings)
              const modeLabel = MODE_LABEL_MAP[p.settings.mode] ?? p.settings.mode
              return (
                <div
                  key={p.id}
                  className={`user-preset-row user-preset-card ${isActive ? 'active' : ''}`}
                >
                  <div className="user-preset-main">
                    {isEditing ? (
                      <div className="user-preset-rename-box">
                        <input
                          ref={renameInputRef}
                          className="text-input user-preset-rename-input"
                          value={editingDraft}
                          maxLength={64}
                          aria-label={`Rename preset ${p.name}`}
                          onChange={(e) => setEditingDraft(e.target.value)}
                          onBlur={() => commitRename(p.id)}
                          onKeyDown={(e) => {
                            if (e.nativeEvent.isComposing || e.keyCode === 229) return
                            if (e.key === 'Enter') {
                              e.preventDefault()
                              commitRename(p.id)
                            } else if (e.key === 'Escape') {
                              e.preventDefault()
                              setEditingId(null)
                            }
                          }}
                        />
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="user-preset-apply"
                        onClick={() => onApplyUserPreset(p.id)}
                        title={`Apply "${p.name}" (${modeLabel}, ${p.settings.cols} cols)`}
                      >
                        {p.thumbnail ? (
                          <img
                            src={p.thumbnail}
                            alt=""
                            aria-hidden="true"
                            className="user-preset-thumb"
                            loading="lazy"
                            width={52}
                            height={36}
                          />
                        ) : (
                          <span
                            className="user-preset-swatch"
                            aria-hidden="true"
                            style={{ background: p.settings.bg, color: p.settings.fg }}
                          >
                            ▓▒
                          </span>
                        )}
                        <span className="user-preset-info">
                          <span className="user-preset-title-row">
                            <b>{p.name}</b>
                            {isActive && (
                              <span className={`preset-state-chip ${activePresetDirty ? 'dirty' : ''}`}>
                                {activePresetDirty ? 'Modified' : 'Active'}
                              </span>
                            )}
                          </span>
                          <small className="user-preset-meta">
                            {modeLabel} · {p.settings.cols}c
                            {fxCount > 0 ? ` · ${fxCount} FX` : ''}
                            {p.settings.lut !== 'none' ? ` · ${p.settings.lut}` : ''}
                            {p.settings.charSet === 'custom' ? ' · custom' : ''}
                            {' · '}
                            {formatRelativeTime(p.updatedAt)}
                          </small>
                        </span>
                      </button>
                    )}
                  </div>

                  <div className="user-preset-actions" role="group" aria-label={`Actions for ${p.name}`}>
                    {isActive && activePresetDirty && (
                      <button
                        type="button"
                        className="btn small preset-icon-act preset-act-update"
                        onClick={() => onUpdatePreset(p.id)}
                        title={`Update "${p.name}" with current settings`}
                        aria-label={`Update preset ${p.name}`}
                      >
                        ↻
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn small preset-icon-act"
                      onClick={() => {
                        setEditingId(p.id)
                        setEditingDraft(p.name)
                      }}
                      title="Rename preset"
                      aria-label={`Rename preset ${p.name}`}
                    >
                      ✎
                    </button>
                    <button
                      type="button"
                      className="btn small preset-icon-act"
                      onClick={() => onDuplicateUserPreset(p.id)}
                      title="Duplicate preset"
                      aria-label={`Duplicate preset ${p.name}`}
                    >
                      ⧉
                    </button>
                    <button
                      type="button"
                      className={`btn small preset-icon-act ${copiedId === p.id ? 'copied' : ''}`}
                      onClick={() => void handleCopyPresetLink(p)}
                      title="Copy compact share link for this preset"
                      aria-label={copiedId === p.id ? `Share link copied for ${p.name}` : `Copy share link for ${p.name}`}
                    >
                      {copiedId === p.id ? '✓' : '🔗'}
                    </button>
                    <button
                      type="button"
                      className="btn small preset-icon-act"
                      onClick={() => handleDownloadSingle(p)}
                      title="Download this preset as .json"
                      aria-label={`Download preset ${p.name} as JSON`}
                    >
                      ⬇
                    </button>
                    <button
                      type="button"
                      className="btn small preset-icon-act user-preset-del"
                      onClick={() => onDeleteUserPreset(p.id)}
                      title={`Delete "${p.name}" (can undo)`}
                      aria-label={`Delete preset ${p.name}`}
                    >
                      ✕
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        <div className="btn-row">
          <button
            type="button"
            className="btn small"
            onClick={onExportAllPresets}
            disabled={userPresets.length === 0}
            title="Download all saved presets as a portable JSON backup"
          >
            ⬇ Export Pack (.json)
          </button>
          <button
            type="button"
            className="btn small"
            onClick={onTriggerImportPresets}
            title="Import a preset pack (.json), single preset, or share link file"
          >
            ⬆ Import (.json)
          </button>
        </div>
      </Section>

      <Section title={`One-click recipes — ${RECIPES.length} looks, all free`}>
        <input
          type="search"
          className="text-input preset-filter-input"
          value={recipeFilter}
          onChange={(e) => setRecipeFilter(e.target.value)}
          placeholder={`Search ${RECIPES.length} curated recipes (e.g. Matrix, Game Boy, CRT)…`}
          aria-label="Filter curated recipes"
        />
        {filteredRecipes.length === 0 ? (
          <p className="muted" style={{ margin: '6px 0 8px' }}>
            No recipes match &ldquo;{recipeFilter}&rdquo;.
          </p>
        ) : (
          <div className="recipe-grid">
            {filteredRecipes.map((r: Recipe) => (
              <button key={r.id} type="button" className="recipe-card" onClick={() => onApplyRecipe(r.id)}>
                <b>{r.name}</b>
                <small>{r.desc}</small>
              </button>
            ))}
          </div>
        )}
      </Section>

      <Section title="Share &amp; load look">
        <p className="muted">
          Compact share URLs encode only your active changes (~90% shorter) and work in chat, bio links, and bookmarks.
        </p>
        <div className="btn-row">
          <button type="button" className="btn small primary" onClick={onCopyCurrentShareLink}>
            🔗 Copy Compact Share Link
          </button>
        </div>
        <div style={{ marginTop: 10 }}>
          <input
            className="text-input"
            value={recipeCode}
            onChange={(e) => onRecipeCodeChange(e.target.value)}
            placeholder="Paste share URL (#s=…), recipe code, or preset JSON…"
            aria-label="Paste recipe code, share link, or preset JSON"
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing || e.keyCode === 229) return
              if (e.key === 'Enter' && recipeCode.trim()) {
                e.preventDefault()
                onLoadRecipeCode()
              }
            }}
          />
          <div className="btn-row">
            <button type="button" className="btn small" onClick={onLoadRecipeCode} disabled={!recipeCode.trim()}>
              Load Look
            </button>
            <button
              type="button"
              className="btn small"
              onClick={onSaveRecipeCodeAsPreset}
              disabled={!recipeCode.trim()}
              title="Parse and save this shared link or JSON directly into your presets"
            >
              + Load &amp; Save Preset
            </button>
          </div>
        </div>
      </Section>
    </div>
  )
}
