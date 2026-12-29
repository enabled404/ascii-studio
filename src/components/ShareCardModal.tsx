// Interactive Visual Share Card Studio Modal: live real-time canvas preview with
// 5 gallery themes (macOS Terminal, 1984 CRT, Museum Gallery, Cyberpunk HUD, Holographic),
// 4 social aspect ratios (16:9 X/Twitter, 1:1 Square, 4:5 Instagram, 9:16 Reels/Wallpaper),
// custom title & @handle, 1-click PNG download & Clipboard copy.

import { useEffect, useId, useRef, useState } from 'react'
import NativeDialog from './NativeDialog'
import {
  copyCanvasToClipboard,
  downloadBlob,
  drawShowcaseCardToCanvas,
  type ShareCardAspect,
  type ShareCardTheme,
} from '../engine/exporters'

export interface ShareCardModalProps {
  open: boolean
  onClose: () => void
  artCanvas: HTMLCanvasElement | null
  bgColor: string
  defaultTitle: string
  subtitle: string
  onToast: (msg: string) => void
}

const THEMES: { id: ShareCardTheme; label: string; badge: string }[] = [
  { id: 'terminal', label: 'macOS Terminal', badge: 'Glass' },
  { id: 'crt', label: '1984 CRT Monitor', badge: 'Retro' },
  { id: 'cyber-hud', label: 'Cyberpunk HUD', badge: 'Neon' },
  { id: 'gallery', label: 'Museum Gallery', badge: 'Print' },
  { id: 'holographic', label: 'Holographic Foil', badge: 'Rare' },
]

const ASPECTS: { id: ShareCardAspect; label: string; desc: string }[] = [
  { id: '16:9', label: '16:9', desc: 'X / YouTube' },
  { id: '1:1', label: '1:1', desc: 'Square / Discord' },
  { id: '4:5', label: '4:5', desc: 'IG Portrait' },
  { id: '9:16', label: '9:16', desc: 'Reels / Phone' },
]

export default function ShareCardModal({
  open,
  onClose,
  artCanvas,
  bgColor,
  defaultTitle,
  subtitle,
  onToast,
}: ShareCardModalProps) {
  const titleId = useId()
  const previewCanvasRef = useRef<HTMLCanvasElement>(null)
  const [theme, setTheme] = useState<ShareCardTheme>('terminal')
  const [aspect, setAspect] = useState<ShareCardAspect>('16:9')
  const [title, setTitle] = useState(defaultTitle)
  const [handle, setHandle] = useState('')
  const [showWatermark, setShowWatermark] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (open) setTitle(defaultTitle)
  }, [open, defaultTitle])

  useEffect(() => {
    if (!open || !artCanvas || !previewCanvasRef.current) return
    drawShowcaseCardToCanvas(previewCanvasRef.current, artCanvas, bgColor, {
      aspect,
      theme,
      title: title.trim() || defaultTitle,
      subtitle,
      handle,
      showWatermark,
    })
  }, [open, artCanvas, bgColor, aspect, theme, title, defaultTitle, subtitle, handle, showWatermark])

  const handleDownload = async () => {
    const c = previewCanvasRef.current
    if (!c) return
    setBusy(true)
    try {
      const blob = await new Promise<Blob | null>((res) => c.toBlob(res, 'image/png'))
      if (blob) {
        downloadBlob(blob, `ascii-studio-${theme}-${aspect.replace(':', 'x')}.png`)
        onToast(`Downloaded ${theme} Share Card (${c.width}×${c.height} PNG)!`)
      }
    } finally {
      setBusy(false)
    }
  }

  const handleCopy = async () => {
    const c = previewCanvasRef.current
    if (!c) return
    setBusy(true)
    try {
      await copyCanvasToClipboard(c)
      onToast('Share Card copied to clipboard — ready to paste into X, Discord, or Slack!')
    } catch {
      onToast('Clipboard blocked — click Download PNG instead')
    } finally {
      setBusy(false)
    }
  }

  return (
    <NativeDialog
      open={open}
      onClose={onClose}
      ariaLabelledBy={titleId}
      className="share-card-dialog"
    >
      <div className="share-card-modal">
        <div className="share-card-head">
          <div>
            <h1 id={titleId}>✨ Share Card Studio</h1>
            <p className="muted" style={{ margin: '2px 0 0' }}>
              Frame your ASCII artwork into a gallery-grade poster ready for X, Reddit, Discord, or Instagram.
            </p>
          </div>
          <button type="button" className="btn small icon-btn" onClick={onClose} aria-label="Close Share Card Studio">
            ✕
          </button>
        </div>

        <div className="share-card-body">
          <div className="share-card-stage">
            <canvas ref={previewCanvasRef} className="share-card-preview-canvas" />
          </div>

          <div className="share-card-controls">
            <div className="ctl">
              <span className="ctl-label"><span>Frame Theme</span></span>
              <div className="share-theme-list">
                {THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`share-theme-btn ${theme === t.id ? 'active' : ''}`}
                    aria-pressed={theme === t.id}
                    onClick={() => setTheme(t.id)}
                  >
                    <span>{t.label}</span>
                    <small>{t.badge}</small>
                  </button>
                ))}
              </div>
            </div>

            <div className="ctl">
              <span className="ctl-label"><span>Aspect Ratio</span></span>
              <div className="share-aspect-grid">
                {ASPECTS.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    className={`share-aspect-btn ${aspect === a.id ? 'active' : ''}`}
                    aria-pressed={aspect === a.id}
                    onClick={() => setAspect(a.id)}
                  >
                    <b>{a.label}</b>
                    <small>{a.desc}</small>
                  </button>
                ))}
              </div>
            </div>

            <label className="ctl">
              <span className="ctl-label"><span>Card Title</span></span>
              <input
                className="text-input"
                value={title}
                maxLength={48}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Artwork title…"
              />
            </label>

            <label className="ctl">
              <span className="ctl-label"><span>Creator Handle (optional)</span></span>
              <input
                className="text-input"
                value={handle}
                maxLength={40}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="@yourhandle"
              />
            </label>

            <label className="export-inline-check" style={{ marginBottom: 10 }}>
              <input
                type="checkbox"
                checked={showWatermark}
                onChange={(e) => setShowWatermark(e.target.checked)}
              />
              <span>Include subtle asciipro.vercel.app badge</span>
            </label>

            <div className="share-card-cta-stack">
              <button type="button" className="btn primary" disabled={busy} onClick={() => void handleDownload()}>
                {busy ? 'Rendering…' : '⬇ Download High-Res PNG'}
              </button>
              <button type="button" className="btn" disabled={busy} onClick={() => void handleCopy()}>
                📋 Copy Card Image
              </button>
            </div>
          </div>
        </div>
      </div>
    </NativeDialog>
  )
}
