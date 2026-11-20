import { Nav } from "@/components/nav"
import { DressCode } from "@/components/sections/dress-code"
import { Footer } from "@/components/sections/footer"
import { Gifts } from "@/components/sections/gifts"
import { Hero } from "@/components/sections/hero"
import { Info } from "@/components/sections/info"
import { Photos } from "@/components/sections/photos"
import { Rsvp } from "@/components/sections/rsvp"
import { Toaster } from "@/components/ui/sonner"

export default function App() {
  return (
    <>
      <main className="mx-auto flex max-w-xl flex-col gap-14 overflow-x-clip px-5 pt-4 sm:px-6 md:pt-20">
        <Hero />
        <Info />
        <DressCode />
        <Rsvp />
        <Gifts />
        <Photos />
        <Footer />
      </main>
      <Nav />
      <Toaster position="top-center" />
    </>
  )
}
