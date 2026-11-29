// Accessible modal wrapper built on native <dialog> + showModal().
// Uses top-layer rendering, built-in inert background & focus return,
// pure CSS scroll containment (overscroll-behavior: contain), and
// progressive light-dismiss via closedby="any" with pointerdown/up fallback.

import { useEffect, useRef, type ReactNode } from 'react'

export interface NativeDialogProps {
  open: boolean
  onClose: () => void
  ariaLabelledBy?: string
  ariaLabel?: string
  className?: string
  closedBy?: 'any' | 'closerequest' | 'none'
  children: ReactNode
}

export default function NativeDialog({
  open,
  onClose,
  ariaLabelledBy,
  ariaLabel,
  className = '',
  closedBy = 'any',
  children,
}: NativeDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  // Synchronize React `open` state with native top-layer showModal() / close()
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open) {
      if (!dialog.open) {
        try {
          dialog.showModal()
        } catch {
          // Guard against edge cases where element is detached during rapid unmount
        }
      }
    } else if (dialog.open) {
      dialog.close()
    }
  }, [open])

  // Hook into native close event (Esc, back gesture, form[method=dialog], closedby)
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => {
      dialog.returnValue = ''
      onCloseRef.current()
    }

    dialog.addEventListener('close', handleClose)
    return () => dialog.removeEventListener('close', handleClose)
  }, [])

  // Progressive fallback for light-dismiss when browser lacks <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || closedBy !== 'any') return
    if (typeof HTMLDialogElement !== 'undefined' && 'closedBy' in HTMLDialogElement.prototype) {
      return
    }

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect()
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
    }

    let pressedOutside = false
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e)
    }
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e) && dialog.open) {
        dialog.close()
      }
      pressedOutside = false
    }

    dialog.addEventListener('pointerdown', onPointerDown)
    dialog.addEventListener('pointerup', onPointerUp)
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown)
      dialog.removeEventListener('pointerup', onPointerUp)
    }
  }, [closedBy])

  const extraAttrs = { closedby: closedBy } as Record<string, string>

  return (
    <dialog
      ref={dialogRef}
      className={`native-dialog ${className}`.trim()}
      aria-labelledby={ariaLabelledBy}
      aria-label={!ariaLabelledBy ? ariaLabel : undefined}
      {...extraAttrs}
    >
      {open ? children : null}
    </dialog>
  )
}
