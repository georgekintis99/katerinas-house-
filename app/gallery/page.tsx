import type { Metadata } from "next"
import FullscreenGallery from "@/components/gallery/FullscreenGallery"

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "Browse photos of Katerina's House — exterior, interior, the private garden, and the beach just 100m away. A beautiful holiday home in Kalamata, Greece.",
  alternates: { canonical: "https://katerinashouse.com/gallery" },
}

export default function GalleryPage() {
  return (
    <div className="bg-cream min-h-screen pt-24">
      {/* Page header */}
      <div className="section-padding pb-0 container-wide text-center">
        <p className="label-eyebrow">The Property</p>
        <h1 className="heading-xl text-charcoal mb-4">Photo Gallery</h1>
        <p className="text-charcoal/60 max-w-lg mx-auto mb-12">
          Every corner of Katerina&apos;s House, from the private garden to the sea-facing terrace.
          Click any photo to view full-screen.
        </p>
      </div>

      <div className="section-padding pt-8 container-wide">
        <FullscreenGallery />
      </div>
    </div>
  )
}
