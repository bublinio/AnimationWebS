import Header from '@/components/shared/Header'
import Services from '@/components/shared/Services'
import HowWeWork from '@/components/shared/HowWeWork'
import Advantages from '@/components/shared/Advantages'
import Calculator from '@/components/shared/Calculator'
import Reviews from '@/components/shared/Reviews'
import Fleet from '@/components/shared/Fleet'
import Contacts from '@/components/shared/Contacts'
import Footer from '@/components/shared/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <Services />
      <HowWeWork />
      <Advantages />
      <Calculator />
      <Reviews />
      <Fleet />
      <Contacts />
      <Footer />
    </>
  )
}
