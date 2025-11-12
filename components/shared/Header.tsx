import Image from 'next/image'
import { FlipWords } from '../ui/flip-words'
import Link from 'next/link'

// Выносим компоненты за пределы основного компонента
const BackgroundLayer = () => (
  <>
    <div className="absolute inset-0 z-0">
      <Image
        src="/header.jpg"
        alt="Профессиональные грузчики за работой"
        className="object-cover" // Убрали w-full h-full чтобы не растягивалось
        fill
        priority
        quality={85}
        sizes="100vw"
        style={{
          objectPosition: 'center center', // Обеспечиваем правильное позиционирование
        }}
      />
    </div>
    <div className="absolute inset-0 z-1 bg-gradient-to-t from-[#0b002c] via-[#0b002c]/90 to-[#0b002c]/40" />
  </>
)

interface HeaderContentProps {
  device: 'mobile' | 'tablet' | 'laptop' | 'desktop'
}

const HeaderContent = ({ device }: HeaderContentProps) => {
  const words = ['Квартирные', 'Офисные', 'Торговые', 'Складские']

  // Размеры текста для разных устройств
  const textSizes = {
    subtitle: {
      mobile: 'text-3xl',
      tablet: 'text-2xl',
      laptop: 'text-3xl',
      desktop: 'text-3xl',
    },
    button: {
      mobile: 'px-10 py-4',
      tablet: 'px-20 py-4',
      laptop: 'px-24 py-5',
      desktop: 'px-28 py-6',
    },
  }

  return (
    <div className="flex flex-col text-center z-10 w-[60vw] justify-center">
      <h1 className="text-center z-10 w-[60vw] flex-col">
        <div className="relative inline-block min-w-[200px]">
          <FlipWords words={words} />
        </div>
        <p
          className={`mt-2 text-white font-bold drop-shadow-[0_0_5px_#fff] drop-shadow-[0_0_15px_#fff] drop-shadow-[0_0_25px_#fff] ${textSizes.subtitle[device]}`}
        >
          переезды без хлопот
        </p>
      </h1>
      <h2 className="text-center text-gray-300 mt-2">
        Аккуратно, быстро и с заботой о ваших вещах. Работаем по договору с
        фиксированной ценой.
      </h2>
      <p className="mt-2 text-gray-400 font-bold">
        Наш tel:+79991234567, позвоните нам
      </p>
      {(device === 'mobile' || device === 'tablet') && (
        <Link
          href="tel:+79991234567"
          className={`mt-4 font-bold bg-white/10 text-white backdrop-blur-md rounded-lg border border-white/20 shadow-lg hover:bg-white/20 transition-all duration-300 hover:shadow-xl ${textSizes.button[device]}`}
        >
          Позвонить
        </Link>
      )}
    </div>
  )
}

export default function Header() {
  return (
    <>
      {/* Mobile View */}
      <div className="w-screen h-screen sm:hidden flex justify-center relative">
        <BackgroundLayer />
        <HeaderContent device="mobile" />
      </div>

      {/* Tablet View */}
      <div className="w-screen h-screen hidden sm:flex md:hidden justify-center relative">
        <BackgroundLayer />
        <HeaderContent device="tablet" />
      </div>

      {/* Small Laptop View */}
      <div className="w-screen h-screen hidden md:flex lg:hidden justify-center relative">
        <BackgroundLayer />
        <HeaderContent device="laptop" />
      </div>

      {/* Laptop View */}
      <div className="w-screen h-screen hidden lg:flex 2xl:hidden justify-center relative">
        <BackgroundLayer />
        <HeaderContent device="laptop" />
      </div>

      {/* 4K View */}
      <div className="w-screen h-screen hidden 2xl:flex justify-center relative">
        <BackgroundLayer />
        <HeaderContent device="desktop" />
      </div>
    </>
  )
}
