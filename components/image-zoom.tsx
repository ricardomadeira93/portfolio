"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

// A screenshot that opens at full size when clicked. Uses a native modal
// <dialog>, so Escape closes it and focus returns to the thumbnail. A click
// anywhere on the open image or its backdrop closes it too.
export function ImageZoom({
  src,
  alt,
  width,
  height,
  sizes,
  label = "Open full size",
}: {
  src: string
  alt: string
  width: number
  height: number
  sizes: string
  label?: string
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = "hidden"
    return () => {
      root.style.overflow = previous
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => {
          dialog.current?.showModal()
          setOpen(true)
        }}
        aria-label={`${label}: ${alt}`}
        className="block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} className="h-auto w-full" />
      </button>
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        onClick={() => dialog.current?.close()}
        aria-label={alt}
        className="m-auto max-h-none max-w-none cursor-zoom-out bg-transparent p-0 backdrop:bg-black/85"
      >
        {open && (
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="100vw"
            className="h-auto max-h-[92vh] w-auto max-w-[96vw] object-contain"
          />
        )}
      </dialog>
    </>
  )
}
