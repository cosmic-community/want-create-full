import GalleryGrid from '@/components/GalleryGrid'
import { getGalleryImages } from '@/lib/cosmic'

export const metadata = {
  title: 'Gallery | Heart of Ecuador',
}

export default async function GalleryPage() {
  const images = await getGalleryImages()

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-ocean-800">Gallery</h1>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            High-quality photos showcasing the impact of Heart of Ecuador's relief efforts.
          </p>
        </div>
        <GalleryGrid images={images} />
      </div>
    </div>
  )
}