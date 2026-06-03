import { createBucketClient } from '@cosmicjs/sdk'
import type {
  SiteSettings,
  Page,
  GalleryImage,
  FinancialData,
  TeamMember,
} from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'site-settings' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.object as SiteSettings
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch site settings')
  }
}

export async function getPages(): Promise<Page[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'pages' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as Page[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch pages')
  }
}

export async function getPage(slug: string): Promise<Page | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'pages', slug })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.object as Page
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch page')
  }
}

export async function getGalleryImages(): Promise<GalleryImage[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'gallery-images' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    const images = response.objects as GalleryImage[]
    return images.sort((a, b) => {
      const orderA = Number(a.metadata?.display_order ?? 0)
      const orderB = Number(b.metadata?.display_order ?? 0)
      return orderA - orderB
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch gallery images')
  }
}

export async function getFinancialData(): Promise<FinancialData[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'financial-data' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    const data = response.objects as FinancialData[]
    return data.sort((a, b) => {
      const yearA = Number(a.metadata?.fiscal_year ?? 0)
      const yearB = Number(b.metadata?.fiscal_year ?? 0)
      return yearB - yearA
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch financial data')
  }
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'team-members' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as TeamMember[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch team members')
  }
}