/** A paragraph is a string; a bulleted list is an array of strings. */
export type LegalBlock = string | string[]

export interface LegalDocument {
  kicker: string
  title: string
  intro: string
  updatedLabel: string
  updated: string
  sections: Array<{ heading: string; body: LegalBlock[] }>
}
