import { useLayoutEffect, useRef } from 'react'

export default function StoreDialog({ children, heading, onClose, ...props }) {
  const dialog = useRef(null)
  useLayoutEffect(() => {
    if (!dialog.current.open) dialog.current.showModal()
    dialog.current.querySelector('[data-dialog-focus]')?.focus()
  }, [])

  return (
    <dialog {...props} ref={dialog} onClose={onClose} onClick={(event) => {
      if (event.target === event.currentTarget) dialog.current.close()
    }}>
      {heading
        ? <header><h2 id={props['aria-labelledby']}>{heading}</h2><button type="button" aria-label="Закрыть поиск" onClick={() => dialog.current.close()}>×</button></header>
        : <button className="dialog-close" type="button" aria-label="Закрыть" onClick={() => dialog.current.close()}>×</button>}
      {children}
    </dialog>
  )
}
