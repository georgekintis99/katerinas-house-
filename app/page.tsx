import type { Metadata } from "next"
import HeroSection from "@/components/home/HeroSection"
import FeaturesStrip from "@/components/home/FeaturesStrip"
import PhotoTeaser from "@/components/home/PhotoTeaser"
import AmenitiesPreview from "@/components/home/AmenitiesPreview"
import ReviewsCarousel from "@/components/home/ReviewsCarousel"
import BookingCTA from "@/components/home/BookingCTA"

export const metadata: Metadata = {
  title: "Katerina's House | Beach Vacation Rental in Kalamata, Greece",
  description:
    "Stay 100m from the beach at Katerina's House — a private 2-bedroom holiday home in Kalamata, Greece. 5-star rated on Airbnb. Private garden, full kitchen & SUP board. Book direct and save.",
  alternates: {
    canonical: "https://katerinashouse.com",
  },
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesStrip />
      <PhotoTeaser />
      <AmenitiesPreview />
      <ReviewsCarousel />
      <BookingCTA />
    </>
  )
}
