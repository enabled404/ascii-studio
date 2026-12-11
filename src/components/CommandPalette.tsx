// Universal Command Palette (⌘K / Ctrl+K) for instant keyboard access to
// all 106+ render styles, curated recipes, saved user presets, and studio actions.

import { useEffect, useId, useMemo, useRef, useState } from 'react'
import NativeDialog from './NativeDialog'
import { CATEGORIES, MODES, RECIPES } from '../catalog'
import type { ModeId } from '../types'

export interface CommandAction {
  id: string
  label: string
  hint: string
  group: 'Actions' | 'Presets' | 'Recipes' | 'Styles'
  badge?: string
  shortcut?: string
  keywords?: string
  active?: boolean
  starred?: boolean
  run: () => void
}

export interface SavedPresetSummary {
  id: string
  name: string
  mode: ModeId
  createdAt: number
}

export interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  activeMode: ModeId
  favoriteModes: string[]
  userPresets: SavedPresetSummary[]
  onSelectMode: (mode: ModeId) => void
  onApplyRecipe: (recipeId: string) => void
  onApplyUserPreset: (presetId: string) => void
  actions: Omit<CommandAction, 'group'>[]
}

const CAT_LABELS: Record<string, string> = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]))

export default function CommandPalette({
  open,
  onClose,
  activeMode,
  favoriteModes,
  userPresets,
  onSelectMode,
  onApplyRecipe,
  onApplyUserPreset,
  actions,
}: CommandPaletteProps) {
  const titleId = useId()
  const [query, setQuery] = useState('')
  const [selectedIdx, setSelectedIdx] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) {
      setQuery('')
      setSelectedIdx(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  const allItems = useMemo<CommandAction[]>(() => {
    const favSet = new Set(favoriteModes)
    const items: CommandAction[] = []

    for (const a of actions) {
      items.push({ ...a, group: 'Actions' })
    }

    for (const p of userPresets) {
      items.push({
        id: `preset-${p.id}`,
        label: p.name,
        hint: `Saved preset · ${MODES.find((m) => m.id === p.mode)?.label ?? p.mode}`,
        group: 'Presets',
        badge: 'Saved',
        keywords: `preset saved custom ${p.mode}`,
        run: () => onApplyUserPreset(p.id),
      })
    }

    for (const r of RECIPES) {
      items.push({
        id: `recipe-${r.id}`,
        label: r.name,
        hint: r.desc,
        group: 'Recipes',
        badge: 'Recipe',
        keywords: `recipe look aesthetic ${r.id}`,
        run: () => onApplyRecipe(r.id),
      })
    }

    for (const m of MODES) {
      const cat = CAT_LABELS[m.category] ?? m.category
      items.push({
        id: `style-${m.id}`,
        label: m.label,
        hint: m.blurb,
        group: 'Styles',
        badge: cat,
        keywords: `style mode render ${m.id} ${cat}`,
        active: activeMode === m.id,
        starred: favSet.has(m.id),
        run: () => onSelectMode(m.id as ModeId),
      })
    }

    return items
  }, [actions, userPresets, activeMode, favoriteModes, onSelectMode, onApplyRecipe, onApplyUserPreset])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) {
      // Show quick actions, saved presets, top recipes, and starred/featured styles first
      const quickActions = allItems.filter((i) => i.group === 'Actions')
      const presets = allItems.filter((i) => i.group === 'Presets')
      const starredStyles = allItems.filter((i) => i.group === 'Styles' && i.starred)
      const topRecipes = allItems.filter((i) => i.group === 'Recipes').slice(0, 6)
      const topStyles = allItems.filter((i) => i.group === 'Styles' && !i.starred).slice(0, 12)
      return [...quickActions, ...presets, ...starredStyles, ...topRecipes, ...topStyles]
    }

    const tokens = q.split(/\s+/).filter(Boolean)
    const scored: { item: CommandAction; score: number }[] = []

    for (const item of allItems) {
      const labelL = item.label.toLowerCase()
      const hay = `${labelL} ${item.hint.toLowerCase()} ${(item.keywords ?? '').toLowerCase()} ${(item.badge ?? '').toLowerCase()}`
      if (!tokens.every((t) => hay.includes(t))) continue

      let score = 0
      if (labelL === q) score += 100
      else if (labelL.startsWith(q)) score += 60
      else if (labelL.includes(q)) score += 35
      if (item.starred) score += 15
      if (item.group === 'Actions') score += 10
      if (item.group === 'Presets') score += 12
      scored.push({ item, score })
    }

    scored.sort((a, b) => b.score - a.score)
    const top = scored.slice(0, 40).map((s) => s.item)
    // Keep groups contiguous so each section header appears only once, ordered by highest-scoring hit per group
    const groupOrder: CommandAction['group'][] = []
    for (const item of top) {
      if (!groupOrder.includes(item.group)) groupOrder.push(item.group)
    }
    const grouped: CommandAction[] = []
    for (const grp of groupOrder) {
      for (const item of top) {
        if (item.group === grp) grouped.push(item)
      }
    }
    return grouped
  }, [query, allItems])

  useEffect(() => {
    setSelectedIdx(0)
  }, [query])

  useEffect(() => {
    const container = listRef.current
    if (!container) return
    const activeEl = container.querySelector<HTMLElement>(`[data-cmd-idx="${selectedIdx}"]`)
    activeEl?.scrollIntoView({ block: 'nearest' })
  }, [selectedIdx])

  const execute = (item: CommandAction | undefined) => {
    if (!item) return
    onClose()
    item.run()
  }

  return (
    <NativeDialog
      open={open}
      onClose={onClose}
      ariaLabelledBy={titleId}
      className="cmd-palette-dialog"
    >
      <div className="cmd-palette">
        <div className="cmd-palette-head">
          <h1 id={titleId} className="visually-hidden">Command Palette</h1>
          <span className="cmd-palette-icon" aria-hidden="true">⌘</span>
          <input
            ref={inputRef}
            type="search"
            className="cmd-palette-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 106+ styles, recipes, presets, or actions…"
            aria-label="Search styles, recipes, presets, and studio actions"
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing || e.keyCode === 229) return
              if (e.key === 'ArrowDown') {
                e.preventDefault()
                setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0))
              } else if (e.key === 'ArrowUp') {
                e.preventDefault()
                setSelectedIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0))
              } else if (e.key === 'Home') {
                e.preventDefault()
                setSelectedIdx(0)
              } else if (e.key === 'End') {
                e.preventDefault()
                setSelectedIdx(Math.max(0, filtered.length - 1))
              } else if (e.key === 'Enter') {
                e.preventDefault()
                execute(filtered[selectedIdx])
              }
            }}
          />
          <button
            type="button"
            className="btn small icon-btn"
            onClick={onClose}
            aria-label="Close command palette"
          >
            Esc
          </button>
        </div>

        <div className="cmd-palette-list" ref={listRef} role="listbox" aria-label="Matching commands">
          {filtered.length === 0 ? (
            <div className="cmd-palette-empty">
              No styles, recipes, or actions match &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((item, idx) => {
              const showGroup = idx === 0 || filtered[idx - 1].group !== item.group
              const isSelected = idx === selectedIdx
              return (
                <div key={item.id}>
                  {showGroup && <div className="cmd-palette-group">{item.group}</div>}
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    data-cmd-idx={idx}
                    className={`cmd-palette-item ${isSelected ? 'selected' : ''} ${item.active ? 'active-mode' : ''}`}
                    onMouseEnter={() => setSelectedIdx(idx)}
                    onClick={() => execute(item)}
                  >
                    <span className="cmd-item-main">
                      <span className="cmd-item-label">
                        {item.starred && <span className="cmd-star" aria-hidden="true">★ </span>}
                        {item.label}
                        {item.active && <span className="cmd-active-dot">Active</span>}
                      </span>
                      <span className="cmd-item-hint">{item.hint}</span>
                    </span>
                    <span className="cmd-item-meta">
                      {item.badge && <span className="cmd-item-badge">{item.badge}</span>}
                      {item.shortcut && <kbd className="cmd-kbd">{item.shortcut}</kbd>}
                    </span>
                  </button>
                </div>
              )
            })
          )}
        </div>

        <div className="cmd-palette-foot">
          <span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
          <span><kbd>↵</kbd> Select</span>
          <span><kbd>Esc</kbd> Close</span>
          <span className="cmd-palette-count">{filtered.length} shown · {allItems.length} total</span>
        </div>
      </div>
    </NativeDialog>
  )
}
