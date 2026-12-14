export function containsOnlyNumbers(input?: string): boolean {
  if (!input) return false
  return /^[0-9]+$/.test(input)
}

type Final = "o" | "a" | "i" | "e"
export function numberToOrdinalString(num: number, final: Final): string {
  if (num === 0 || num > ORDINAL.length - 1) return `${num}-esim${final}`
  return ORDINAL[num - 1] + final
}

const ORDINAL_EN = [
  "first",
  "second",
  "third",
  "fourth",
  "fifth",
  "sixth",
  "seventh",
  "eighth",
  "ninth",
  "tenth",
]

/** An ordinal number in words, in English: `1` is "first" */
export function numberToOrdinalStringEn(num: number): string {
  if (num > 0 && num <= ORDINAL_EN.length) return ORDINAL_EN[num - 1]
  const tens = num % 100
  if (tens >= 11 && tens <= 13) return `${num}th`
  const suffix = { 1: "st", 2: "nd", 3: "rd" }[num % 10] ?? "th"
  return `${num}${suffix}`
}

export function numberToRoman(num: number): string {
  return ROMAN[num]
}

const ROMAN = ["0", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"]

const ORDINAL = [
  "prim",
  "second",
  "terz",
  "quart",
  "quint",
  "sest",
  "settim",
  "ottav",
  "non",
  "decim",
  "undicesim",
  "dodicesim",
  "tredicesim",
  "quattordicesim",
  "quindicesim",
  "sedicesim",
  "diciassettesim",
  "diciottesim",
  "diciannovesim",
  "ventesim",
]
