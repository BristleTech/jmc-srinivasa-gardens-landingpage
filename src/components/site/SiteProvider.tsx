'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { photos } from '@/lib/content'
import { outline, primary } from '@/lib/styles'
import { Icon } from '@/components/ui/Icon'
import { Photo } from '@/components/ui/Photo'

export type RequestMode = 'enquiry' | 'visit'
type Modal = { type: 'gallery'; index: number | null } | { type: 'info'; title: string; detail: string }

type SiteContext = {
  mode: RequestMode
  plot: string
  setPlot: (plot: string) => void
  submitted: string
  setSubmitted: (message: string) => void
  /** Prepare the enquiry form (request type and plot size) before scrolling to it. */
  contact: (kind?: RequestMode, size?: string) => void
  /** Show an informational dialog. */
  info: (title: string, detail: string) => void
  /** Open the gallery overview (null) or a specific photo. */
  openGallery: (index: number | null) => void
}

const Ctx = createContext<SiteContext | null>(null)

export function useSite() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useSite must be used inside <SiteProvider>')
  return ctx
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<RequestMode>('enquiry')
  const [plot, setPlot] = useState('')
  const [submitted, setSubmitted] = useState('')
  const [modal, setModal] = useState<Modal | null>(null)

  const contact = useCallback((kind: RequestMode = 'enquiry', size = '') => {
    setMode(kind)
    setPlot(size)
    setSubmitted('')
  }, [])
  const info = useCallback((title: string, detail: string) => setModal({ type: 'info', title, detail }), [])
  const openGallery = useCallback((index: number | null) => setModal({ type: 'gallery', index }), [])

  const value = useMemo(
    () => ({ mode, plot, setPlot, submitted, setSubmitted, contact, info, openGallery }),
    [mode, plot, submitted, contact, info, openGallery],
  )

  return (
    <Ctx.Provider value={value}>
      {children}
      <SiteDialog modal={modal} setModal={setModal} onEnquire={() => contact()} />
    </Ctx.Provider>
  )
}

function SiteDialog({ modal, setModal, onEnquire }: { modal: Modal | null; setModal: (m: Modal | null | ((m: Modal | null) => Modal | null)) => void; onEnquire: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const dialogTitle = useRef<HTMLHeadingElement>(null)
  const view = modal?.type === 'gallery' ? (modal.index === null ? 'overview' : 'photo') : modal?.type

  useEffect(() => {
    if (!view || !dialog.current) return
    if (!dialog.current.open) dialog.current.showModal()
    else dialogTitle.current?.focus()
  }, [view])

  const close = () => dialog.current?.close()
  const movePhoto = (delta: number) =>
    setModal(current =>
      current?.type === 'gallery' && current.index !== null
        ? { type: 'gallery', index: (current.index + delta + photos.length) % photos.length }
        : current,
    )

  const title = !modal ? '' : modal.type === 'info' ? modal.title : modal.index === null ? 'Project Gallery' : photos[modal.index][1]

  return (
    <dialog
      ref={dialog}
      onClose={() => setModal(null)}
      onClick={event => {
        if (event.target === event.currentTarget) close()
      }}
      onKeyDown={event => {
        if (modal?.type !== 'gallery' || modal.index === null) return
        if (event.key === 'ArrowRight') { event.preventDefault(); movePhoto(1) }
        if (event.key === 'ArrowLeft') { event.preventDefault(); movePhoto(-1) }
      }}
      aria-labelledby="dialog-title"
      className={`fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-sm border border-line bg-paper text-forest shadow-2xl backdrop:bg-[#091d16]/80 ${modal?.type === 'gallery' ? 'max-w-5xl' : 'max-w-md'}`}
    >
      {modal && (
        <div className="p-4 sm:p-6">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 id="dialog-title" ref={dialogTitle} tabIndex={-1} className="font-display text-2xl">{title}</h2>
            <button type="button" aria-label="Close dialog" onClick={close} className="grid size-11 shrink-0 place-items-center rounded-sm border border-line hover:bg-ivory">
              <Icon name="close" />
            </button>
          </div>

          {modal.type === 'info' ? (
            <>
              <p className="text-base leading-7 text-muted">{modal.detail}</p>
              {modal.title === 'WhatsApp Enquiry' && (
                <a href="#contact" className={`${primary} mt-5`} onClick={() => { close(); onEnquire() }}>
                  Open Enquiry Form <Icon name="arrow" size={16} />
                </a>
              )}
            </>
          ) : modal.index === null ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {photos.map(([name, alt], i) => (
                <button type="button" key={name} aria-label={`Enlarge ${alt}`} onClick={() => setModal({ type: 'gallery', index: i })} className="overflow-hidden rounded-sm border border-line text-left">
                  <Photo name={name} alt={alt} className="aspect-[1.5] w-full" sizes="(min-width: 640px) 33vw, 50vw" />
                  <span className="block px-2 py-2 text-sm font-semibold">{alt}</span>
                </button>
              ))}
            </div>
          ) : (
            <>
              <Photo name={photos[modal.index][0]} alt={photos[modal.index][1]} className="max-h-[60dvh] w-full rounded-sm bg-forest object-contain" sizes="(min-width: 1024px) 1024px, 100vw" />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <button type="button" aria-label="Previous photo" className={`${outline} !px-3`} onClick={() => movePhoto(-1)}>
                  <Icon name="left" />
                </button>
                <button type="button" className={outline} onClick={() => setModal({ type: 'gallery', index: null })}>
                  All Photos · {modal.index + 1}/{photos.length}
                </button>
                <button type="button" aria-label="Next photo" className={`${outline} !px-3`} onClick={() => movePhoto(1)}>
                  <Icon name="arrow" />
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </dialog>
  )
}
