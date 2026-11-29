import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import type { MissionStickerKind } from '@/shared/lib/missionSticker'
import { MissionSticker } from '@/shared/ui/MissionSticker'

// The share image is a canvas, and a mission sticker is an SVG drawn by <MissionSticker>. So the
// sticker is rendered once off screen, its token classes are turned into plain SVG attributes
// (an SVG used as an image cannot see the page's stylesheet), and the result is painted on a
// small canvas of its own that the card canvas then copies.

/** Side of the picture in pixels: the sticker is at most a third of the 810px card image. */
const PICTURE_SIZE = 480
/** How long the browser may take to decode the SVG before the sticker is left out. */
const DECODE_TIMEOUT_MS = 4_000

// Fonts of the page are not available inside an SVG image either: the texts fall back to fonts
// of the device that are close to the ones on screen.
const FONT_FAMILY: Record<string, string> = {
  'font-mincho': "'Hiragino Mincho ProN', 'Yu Mincho', 'Noto Serif CJK JP', serif",
  'font-mono': "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace",
}
const FONT_WEIGHT: Record<string, string> = {
  'font-extrabold': '800',
  'font-semibold': '600',
}

function tokenColor(name: string) {
  if (name === 'none') return 'none'
  const value = getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`)
  // A token that is not in the theme: white keeps the sticker readable.
  return value.trim() || 'white'
}

/** The sticker as SVG text that stands on its own (no classes, colours and fonts written out). */
function stickerSvgText(kind: MissionStickerKind) {
  const holder = document.createElement('div')
  const root = createRoot(holder)
  // Rendered at once, into an element that is not in the page.
  flushSync(() => root.render(<MissionSticker kind={kind} />))
  const svg = holder.querySelector('svg')
  if (!svg) {
    root.unmount()
    return null
  }
  for (const element of svg.querySelectorAll('[class]')) {
    for (const name of element.classList) {
      if (name.startsWith('fill-')) element.setAttribute('fill', tokenColor(name.slice(5)))
      else if (name.startsWith('stroke-')) element.setAttribute('stroke', tokenColor(name.slice(7)))
      else if (FONT_FAMILY[name]) element.setAttribute('font-family', FONT_FAMILY[name])
      else if (FONT_WEIGHT[name]) element.setAttribute('font-weight', FONT_WEIGHT[name])
    }
    element.removeAttribute('class')
  }
  // The shadow and the size classes of the root are for the screen; the canvas draws its own.
  svg.removeAttribute('class')
  svg.setAttribute('width', String(PICTURE_SIZE))
  svg.setAttribute('height', String(PICTURE_SIZE))
  const text = new XMLSerializer().serializeToString(svg)
  root.unmount()
  return text
}

function loadImage(source: string) {
  return new Promise<HTMLImageElement | null>((resolve) => {
    const image = new Image()
    const timer = window.setTimeout(() => resolve(null), DECODE_TIMEOUT_MS)
    image.onload = () => {
      window.clearTimeout(timer)
      resolve(image)
    }
    image.onerror = () => {
      window.clearTimeout(timer)
      resolve(null)
    }
    image.src = source
  })
}

async function stickerPicture(kind: MissionStickerKind) {
  const text = stickerSvgText(kind)
  if (!text) return null
  const image = await loadImage(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(text)}`)
  if (!image) return null
  const canvas = document.createElement('canvas')
  canvas.width = PICTURE_SIZE
  canvas.height = PICTURE_SIZE
  const context = canvas.getContext('2d')
  if (!context) return null
  try {
    context.drawImage(image, 0, 0, PICTURE_SIZE, PICTURE_SIZE)
    // A browser that treats an SVG image as foreign content would make the card canvas
    // unreadable too (no share image at all). Reading one pixel here tells: it throws then.
    context.getImageData(0, 0, 1, 1)
  } catch {
    return null
  }
  return canvas
}

/**
 * Pictures of the mission stickers, ready to be drawn on a canvas. A sticker whose picture
 * could not be made is missing from the map: the card image goes out without it.
 */
export async function missionStickerPictures(kinds: MissionStickerKind[]) {
  const pictures = new Map<MissionStickerKind, HTMLCanvasElement>()
  for (const kind of new Set(kinds)) {
    let picture: HTMLCanvasElement | null = null
    try {
      picture = await stickerPicture(kind)
    } catch {
      // Left out: the share image must not fail because of a sticker.
    }
    if (picture) pictures.set(kind, picture)
  }
  return pictures
}

// Shadow under the sticker, as shares of its width (the screen uses a small drop shadow).
const SHADOW = { offsetY: 0.02, blur: 0.045, alpha: 0.2 }

/**
 * Draws one mission sticker picture with its centre at (centerX, centerY), `width` wide, turned
 * by `tilt` degrees. Units are those of the drawing.
 */
export function drawMissionSticker(
  context: CanvasRenderingContext2D,
  picture: HTMLCanvasElement,
  centerX: number,
  centerY: number,
  width: number,
  tilt: number,
  shadowColor: string,
) {
  context.save()
  context.translate(centerX, centerY)
  context.rotate((tilt * Math.PI) / 180)
  // Canvas shadows are measured in canvas pixels whatever the transform is.
  const { a, b } = context.getTransform()
  const pixelsPerUnit = Math.hypot(a, b)
  // A shadow is as opaque as its shape: a faint copy gives the shadow, the full one covers it.
  context.save()
  context.globalAlpha = SHADOW.alpha
  context.shadowColor = shadowColor
  context.shadowOffsetY = SHADOW.offsetY * width * pixelsPerUnit
  context.shadowBlur = SHADOW.blur * width * pixelsPerUnit
  context.drawImage(picture, -width / 2, -width / 2, width, width)
  context.restore()
  context.drawImage(picture, -width / 2, -width / 2, width, width)
  context.restore()
}
