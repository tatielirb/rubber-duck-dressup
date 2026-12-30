// © 2026 Tatieli Ramos. Licensed under the PolyForm Noncommercial License 1.0.0.
import './duck-lib.css'

export {
  DressUpDuck,
  type DressUpDuckProps,
  type DuckEventHandler,
  type DuckEventName,
} from './components/DressUpDuck'
export { DressDuck } from './components/DressDuck'
export { accessories, slots, type Accessory, type Slot } from './components/accessories'
export { duckColorIds, duckColors, type DuckColorId, type DuckColors } from './lib/duckColors'
export { imageFormats, renderDuckPng, saveDuckImage, type FormatId, type ImageFormat } from './lib/exportImage'
export type { DuckLocale } from './lib/text'
