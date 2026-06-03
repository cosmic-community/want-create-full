import type { GalleryImage } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface GalleryGridProps {
  images: GalleryImage[]
}

export default function GalleryGrid({ images }: GalleryGridProps) {
  if (!images || images.length === 0) {
    return (
      <div className="text-center py-16 text-gray-500">
        No gallery images available yet.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {images.map((image) => {
        const img = image.metadata?.image
        const title = getMetafieldValue(image.metadata?.image_title) || image.title
        const caption = getMetafieldValue(image.metadata?.caption)

        if (!img?.imgix_url) return null

        return (
          <figure
            key={image.id}
            className="group relative overflow-hidden rounded-xl shadow-md bg-gray-100"
          >
            <img
              src={`${img.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
              alt={title}
              width={400}
              height={300}
              className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <h3 className="text-white font-semibold">{title}</h3>
              {caption && <p className="text-gray-200 text-sm mt-1">{caption}</p>}
            </figcaption>
          </figure>
        )
      })}
    </div>
  )
}