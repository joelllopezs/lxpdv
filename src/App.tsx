import { useState } from 'react'
import { Nav } from './components/Nav'
import { Hero } from './sections/Hero'
import { Discover } from './sections/Discover'
import { Features } from './sections/Features'
import { Videos } from './sections/Videos'
import { Gallery } from './sections/Gallery'
import { Benefits } from './sections/Benefits'
import { Closing, ContactModal } from './sections/Closing'

export default function App() {
  const [contact, setContact] = useState(false)
  return (
    <>
      <Nav onContact={() => setContact(true)} />
      <main>
        <Hero />
        <Discover />
        <Features />
        <Videos />
        <Gallery />
        <Benefits />
        <Closing onContact={() => setContact(true)} />
      </main>
      <ContactModal open={contact} onClose={() => setContact(false)} />
    </>
  )
}
