import connectivityImage from '@/assets/images/connectivity.svg'
import deviceCenterImage from '@/assets/images/device-center.webp'
import digitalInfrastructureImage from '@/assets/images/digital-infrastructure.webp'
import digitalMediaAgencyImage from '@/assets/images/digital-media-agency.webp'
import itSolutionsImage from '@/assets/images/it-solutions.svg'
import researchLabImage from '@/assets/images/research-lab.webp'

export const UNIT_ORDER = [
  'connectivity',
  'device-center',
  'digital-infrastructure',
  'digital-media-agency',
  'it-solutions',
  'research-lab',
] as const

export type UnitId = (typeof UNIT_ORDER)[number]

export type ContactUnit = UnitId | 'general'

export const DEFAULT_CONTACT_UNIT: ContactUnit = 'it-solutions'

export function isUnitId(value: unknown): value is UnitId {
  return UNIT_ORDER.some((id) => id === value)
}

export function parseContactUnit(value: string | null | undefined): ContactUnit {
  if (value === 'general' || isUnitId(value)) {
    return value
  }

  return DEFAULT_CONTACT_UNIT
}

export const UNIT_IMAGES: Partial<Record<UnitId, { src: string; alt: string }>> = {
  connectivity: {
    src: connectivityImage,
    alt: 'Illustration of a smartphone showing signal, data usage and top-up packages, linked to a cell tower',
  },
  'device-center': {
    src: deviceCenterImage,
    alt: 'Electronics technician workbench with disassembled laptop and precision tools',
  },
  'digital-infrastructure': {
    src: digitalInfrastructureImage,
    alt: 'Server rack with neatly bundled network patch cabling and soft indicator lights',
  },
  'digital-media-agency': {
    src: digitalMediaAgencyImage,
    alt: 'Digital media studio desk with cinema camera, color-accurate monitor, and acoustic panels',
  },
  'it-solutions': {
    src: itSolutionsImage,
    alt: 'Illustration of an application dashboard connected to separate business systems through an integration hub',
  },
  'research-lab': {
    src: researchLabImage,
    alt: 'Electronics research lab bench with circuit board prototype and oscilloscope',
  },
}
