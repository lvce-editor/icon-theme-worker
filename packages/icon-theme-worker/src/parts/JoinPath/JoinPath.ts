import * as Character from '../Character/Character.ts'

export const joinPath = (...parts: readonly string[]): string => {
  let merged = ''
  for (const part of parts) {
    if (!merged) {
      merged = part
    } else if (merged.endsWith(Character.Slash) && part.startsWith(Character.Slash)) {
      merged += part.slice(1)
    } else if (merged.endsWith(Character.Slash) || part.startsWith(Character.Slash)) {
      merged += part
    } else {
      merged += Character.Slash + part
    }
  }
  return merged
}
