// Categorized Studio Export Hub: live output specs + Discord char-limit helper,
// Social Terminal Showcase Cards (16:9 / 1:1), 1x-4K PNG/JPG/WebP/SVG,
// animated GIF/MP4 recording with progress, developer code exports, and batch ZIP.

import { useState } from 'react'
import { Section } from './Controls'
import type { BatchFormat } from '../engine/exporters'

export interface ExportPanelProps {
  modeLabel: string
  gridCols: number
  gridRows: number
  baseWidth: number
  baseHeight: number
  textCharCount: number
  exporting: boolean
  recording: boolean
  gifProgress: { current: number; total: number } | null
  recordDuration: number
  onRecordDurationChange: (sec: number) => void
  onFitDiscord: () => void
  onExportPNG: (scale: number) => void
  onExportJPG: () => void
  onExportWebP: () => void
  onExportSVG: () => void
  onExportSized: (w: number, h: number, label: string) => void
  onOpenShareCardStudio: () => void
  onExportTerminalCard: (aspect: '16:9' | '1:1', showWatermark: boolean) => void
  onExportContactSheet: (showWatermark: boolean) => void
  onExportGIF: () => void
  onRecordVideo: () => void
  onExportHTML: () => void
  onExportTXT: () => void
  onExportANSI: () => void
  onExportJSON: () => void
  onCopyAnsiCommand: () => void
  onCopyMarkdown: () => void
  onCopyImage: () => void
  onCopyText: () => void
  onCopyShareLink: () => void
  onCopyReactComponent: () => void
  onCopyWebComponent: () => void
  onCopyPythonScript: () => void
  onCopyCHeader: () => void
  batchFormats: BatchFormat[]
  onToggleBatchFormat: (fmt: BatchFormat, checked: boolean) => void
  batchProcessing: boolean
  batchProgress: { current: number; total: number; name: string }
  onTriggerBatchUpload: () => void
}

const DISCORD_CHAR_LIMIT = 1988 // leaves room for ```\n...\n``` code fence

export default function ExportPanel({
  modeLabel,
  gridCols,
  gridRows,
  baseWidth,
  baseHeight,
  textCharCount,
  exporting,
  recording,
  gifProgress,
  recordDuration,
  onRecordDurationChange,
  onFitDiscord,
  onExportPNG,
  onExportJPG,
  onExportWebP,
  onExportSVG,
  onExportSized,
  onOpenShareCardStudio,
  onExportTerminalCard,
  onExportContactSheet,
  onExportGIF,
  onRecordVideo,
  onExportHTML,
  onExportTXT,
  onExportANSI,
  onExportJSON,
  onCopyAnsiCommand,
  onCopyMarkdown,
  onCopyImage,
  onCopyText,
  onCopyShareLink,
  onCopyReactComponent,
  onCopyWebComponent,
  onCopyPythonScript,
  onCopyCHeader,
  batchFormats,
  onToggleBatchFormat,
  batchProcessing,
  batchProgress,
  onTriggerBatchUpload,
}: ExportPanelProps) {
  const [pngScale, setPngScale] = useState<1 | 2 | 3 | 4>(2)
  const [cardWatermark, setCardWatermark] = useState(false)

  const scaledW = Math.round(baseWidth * pngScale)
  const scaledH = Math.round(baseHeight * pngScale)
  const fitsDiscord = textCharCount > 0 && textCharCount <= DISCORD_CHAR_LIMIT

  return (
    <div className="tab-body">
      <div className="export-specs-card" aria-label="Live export specifications">
        <div className="export-spec-row">
          <span className="export-spec-label">Output</span>
          <strong className="export-spec-val">
            {scaledW > 0 ? `${scaledW.toLocaleString()} × ${scaledH.toLocaleString()} px` : `${gridCols}×${gridRows} grid`}
          </strong>
        </div>
        <div className="export-spec-row">
          <span className="export-spec-label">Style / Grid</span>
          <span className="export-spec-meta">{modeLabel} · {gridCols}×{gridRows}</span>
        </div>
        <div className="export-spec-row">
          <span className="export-spec-label">Text size</span>
          <span className="export-spec-discord">
            <span className={`discord-pill ${fitsDiscord ? 'ok' : 'over'}`}>
              {textCharCount.toLocaleString()} chars · {fitsDiscord ? 'Fits Discord' : '>2K limit'}
            </span>
            {!fitsDiscord && (
              <button
                type="button"
                className="btn small fit-discord-btn"
                onClick={onFitDiscord}
                title="Automatically dial Columns to ~54 so plain text fits inside a single Discord message"
              >
                Fit Discord
              </button>
            )}
          </span>
        </div>
      </div>

      <Section title="Quick Copy &amp; Viral Showcase Cards">
        <button
          type="button"
          className="btn primary export-main-cta"
          style={{ marginBottom: 8 }}
          onClick={onOpenShareCardStudio}
          title="Open visual Share Card Studio with 5 gallery themes, 4 aspect ratios & live preview"
        >
          ✨ Open Share Card Studio (5 Themes)
        </button>
        <div className="export-grid">
          <button type="button" className="btn" onClick={onCopyText} title="Copy plain ASCII/Braille text (C)">
            📋 Copy Text Art (C)
          </button>
          <button type="button" className="btn" onClick={onCopyImage} title="Copy rendered artwork image to clipboard">
            🖼 Copy Image
          </button>
          <button
            type="button"
            className="btn highlight-btn"
            disabled={exporting}
            onClick={() => onExportContactSheet(cardWatermark)}
            title="Export a viral 2×2 gallery grid comparing 4 iconic styles of your image in one PNG"
          >
            🎨 4-Style Grid PNG
          </button>
          <button
            type="button"
            className="btn highlight-btn"
            disabled={exporting}
            onClick={() => onExportTerminalCard('16:9', cardWatermark)}
            title="Quick-download a 1600×900 dark terminal showcase card ready for X/Twitter & Reddit"
          >
            ✨ Share Card (16:9)
          </button>
        </div>
        <div className="export-card-opts">
          <label className="export-inline-check">
            <input
              type="checkbox"
              checked={cardWatermark}
              onChange={(e) => setCardWatermark(e.target.checked)}
            />
            <span>Show subtle site badge on Share Card</span>
          </label>
          <button type="button" className="btn small" onClick={onCopyShareLink}>
            🔗 Copy Share Link
          </button>
        </div>
      </Section>

      <Section title="Image, Vector &amp; Wallpapers (Up to 4K)">
        <div className="scale-picker-row" role="group" aria-label="PNG export resolution multiplier">
          {([1, 2, 3, 4] as const).map((sc) => (
            <button
              key={sc}
              type="button"
              className={`scale-pill ${pngScale === sc ? 'active' : ''}`}
              aria-pressed={pngScale === sc}
              onClick={() => setPngScale(sc)}
            >
              {sc === 4 ? '4× (4K)' : `${sc}×`}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="btn primary export-main-cta"
          disabled={exporting}
          onClick={() => onExportPNG(pngScale)}
        >
          {exporting ? 'Rendering…' : `⬇ Download PNG (${pngScale === 4 ? '4K' : `${pngScale}×`}${scaledW > 0 ? ` · ${scaledW}×${scaledH}` : ''})`}
        </button>
        <div className="export-grid" style={{ marginTop: 8 }}>
          <button type="button" className="btn primary" onClick={onExportSVG}>Vector SVG (.svg)</button>
          <button type="button" className="btn" disabled={exporting} onClick={onExportWebP}>WebP (.webp)</button>
          <button type="button" className="btn" disabled={exporting} onClick={onExportJPG}>JPG (.jpg)</button>
          <button type="button" className="btn" disabled={exporting} onClick={() => onExportSized(1920, 1080, 'wallpaper')}>Desktop 1920×1080</button>
          <button type="button" className="btn" disabled={exporting} onClick={() => onExportSized(1080, 1920, 'phone')}>Phone 1080×1920</button>
          <button type="button" className="btn" disabled={exporting} onClick={onExportHTML}>Colour HTML</button>
        </div>
      </Section>

      <Section title="Motion — Animated GIF &amp; Video">
        <div className="scale-picker-row" role="group" aria-label="Video recording duration">
          {([3, 5, 10] as const).map((sec) => (
            <button
              key={sec}
              type="button"
              className={`scale-pill ${recordDuration === sec ? 'active' : ''}`}
              aria-pressed={recordDuration === sec}
              onClick={() => onRecordDurationChange(sec)}
            >
              {sec}s clip
            </button>
          ))}
        </div>
        <div className="export-grid">
          <button type="button" className="btn" disabled={exporting} onClick={onExportGIF}>
            {gifProgress ? `GIF ${gifProgress.current}/${gifProgress.total}…` : '🎞 Animated GIF'}
          </button>
          <button type="button" className={`btn ${recording ? 'primary' : ''}`} disabled={recording} onClick={onRecordVideo}>
            {recording ? `● Recording ${recordDuration}s…` : `🎬 Record Video (${recordDuration}s)`}
          </button>
        </div>
        {gifProgress && (
          <div className="batch-progress-bar" style={{ marginTop: 8 }}>
            <div
              className="batch-progress-fill"
              style={{ width: `${Math.round((gifProgress.current / gifProgress.total) * 100)}%` }}
            />
          </div>
        )}
      </Section>

      <Section title="Terminal &amp; Developer Code">
        <div className="export-grid">
          <button type="button" className="btn" onClick={onExportTXT}>Plain Text (.txt)</button>
          <button type="button" className="btn" onClick={onExportANSI}>ANSI Terminal (.ans)</button>
          <button type="button" className="btn" onClick={onCopyAnsiCommand}>Copy Shell cat cmd</button>
          <button type="button" className="btn" onClick={onCopyMarkdown}>Copy Markdown (README)</button>
          <button type="button" className="btn" onClick={onCopyReactComponent}>Copy React Component</button>
          <button type="button" className="btn" onClick={onCopyWebComponent}>Copy Web Component</button>
          <button type="button" className="btn" onClick={onCopyPythonScript}>Copy Python CLI Script</button>
          <button type="button" className="btn" onClick={onCopyCHeader}>Copy C/C++ Header</button>
          <button type="button" className="btn" onClick={onExportJSON}>JSON Grid (.json)</button>
        </div>
      </Section>

      <Section title="Batch Image Processing &amp; ZIP Export">
        <p className="muted" style={{ marginBottom: 8 }}>
          Convert multiple images with your current style &amp; shaders and download as a ZIP archive.
        </p>
        <div className="batch-format-row">
          {(['png', 'txt', 'svg', 'html'] as BatchFormat[]).map((fmt) => (
            <label key={fmt} className="batch-format-item">
              <input
                type="checkbox"
                checked={batchFormats.includes(fmt)}
                onChange={(e) => onToggleBatchFormat(fmt, e.target.checked)}
              />
              <span>.{fmt.toUpperCase()}</span>
            </label>
          ))}
        </div>
        <button
          type="button"
          className="btn primary"
          disabled={batchProcessing}
          onClick={onTriggerBatchUpload}
          title="Select multiple images to batch process into ASCII ZIP"
        >
          {batchProcessing ? 'Processing batch…' : '📦 Batch Export Images to ZIP'}
        </button>
        {batchProcessing && (
          <div style={{ marginTop: 10 }}>
            <div className="batch-progress-bar">
              <div
                className="batch-progress-fill"
                style={{
                  width: `${batchProgress.total > 0 ? (batchProgress.current / batchProgress.total) * 100 : 0}%`,
                }}
              />
            </div>
            <small className="muted" style={{ display: 'block', marginTop: 4, fontFamily: 'monospace', fontSize: 11 }}>
              Packaging [{batchProgress.current}/{batchProgress.total}]: {batchProgress.name}
            </small>
          </div>
        )}
      </Section>
    </div>
  )
}
