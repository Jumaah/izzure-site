import { CollectionPreview } from '../components/home/CollectionPreview'
import { Hero } from '../components/home/Hero'
import { MaisonPreview } from '../components/home/MaisonPreview'
import { Signature } from '../components/home/Signature'

/** Approved sequence: Hero → Collection preview → Maison preview → Signature → Footer (rendered by App). */
export default function Home() {
  return (
    <>
      <Hero />
      <CollectionPreview />
      <MaisonPreview />
      <Signature />
    </>
  )
}
