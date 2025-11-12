'use client'
import {
  AnimatedSection,
  ScrollElement,
} from '@/components/animations/AnimationSection'

import { BLOCK_SERVICE } from '@/constant/block'

// Общий компонент карточки услуги
interface ServiceCardProps {
  service: (typeof BLOCK_SERVICE)[0]
  cardType: 'left' | 'right'
  height: string
  delay: number
}

const ServiceCard = ({
  service,
  cardType,
  height,
  delay,
}: ServiceCardProps) => {
  const isLeft = cardType === 'left'
  const content = isLeft
    ? { title: service.h1, description: service.h3 }
    : { title: service.h2, description: service.h4 }

  return (
    <ScrollElement direction={isLeft ? 'left' : 'right'} delay={delay}>
      <div
        className={`bg-[#714ae6] p-6 rounded-xl drop-shadow-[0_0_5px_#3500d3] drop-shadow-[0_0_15px_#3500d3] drop-shadow-[0_0_25px_#3500d3] ${height}`}
      >
        <h3 className="text-xl font-semibold text-white mb-3 drop-shadow-[0_0_5px_#fff] drop-shadow-[0_0_15px_#fff] drop-shadow-[0_0_25px_#fff]">
          {content.title}
        </h3>
        <p className="text-[#b2b2b2]">{content.description}</p>
      </div>
    </ScrollElement>
  )
}

// Общий компонент заголовка
const ServiceTitle = ({ size = 'text-5xl' }: { size?: string }) => (
  <ScrollElement direction="up" delay={0.2}>
    <h1
      className={`text-white font-bold drop-shadow-[0_0_5px_#fff] drop-shadow-[0_0_15px_#fff] drop-shadow-[0_0_25px_#fff] ${size} font-black bg-clip-text mb-6 tracking-tight`}
    >
      Наши услуги
    </h1>
  </ScrollElement>
)

// Основной компонент секции услуг
interface ServicesSectionProps {
  breakpointClass: string
  titleSize: string
  containerWidth: string
  cardHeight: string
  layout: 'grid' | 'separate'
  showButton?: boolean
}

const ServicesSection = ({
  breakpointClass,
  titleSize,
  containerWidth,
  cardHeight,
  layout,
}: ServicesSectionProps) => (
  <AnimatedSection className={`bg-[#0b002c] ${breakpointClass} z-2`}>
    <div className="mt-10 text-center flex flex-col justify-center items-center mb-20">
      <ServiceTitle size={titleSize} />

      {layout === 'grid' ? (
        // Grid layout для мобильных и планшетов
        <div
          className={`${containerWidth} grid grid-cols-1 md:grid-cols-2 gap-8 mt-12`}
        >
          {BLOCK_SERVICE.map((service) => (
            <div key={service.key}>
              <ServiceCard
                service={service}
                cardType="left"
                height={cardHeight}
                delay={0.6}
              />
              <div className="mt-8">
                <ServiceCard
                  service={service}
                  cardType="right"
                  height={cardHeight}
                  delay={0.8}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        // Separate layout для десктопов
        <>
          {BLOCK_SERVICE.map((service) => (
            <div
              key={service.key}
              className={`${containerWidth} grid grid-cols-1 md:grid-cols-2 gap-8 mt-12`}
            >
              <ServiceCard
                service={service}
                cardType="left"
                height={cardHeight}
                delay={0.6}
              />
              <ServiceCard
                service={service}
                cardType="right"
                height={cardHeight}
                delay={0.8}
              />
            </div>
          ))}
        </>
      )}
    </div>
  </AnimatedSection>
)

export default function Services() {
  return (
    <main className="bg-[#0b002c] w-screen">
      {/* Градиентный оверлей */}
      <div className="w-screen h-screen absolute bg-gradient-to-t from-[#0c0032] via-[#0c0032]/90 to-[#0c0032]/40" />

      {/* Mobile View */}
      <ServicesSection
        breakpointClass="flex sm:hidden"
        titleSize="text-3xl"
        containerWidth="w-[70vw]"
        cardHeight="h-[300px]"
        layout="grid"
      />

      {/* Tablet View */}
      <ServicesSection
        breakpointClass="md:hidden hidden sm:flex"
        titleSize="text-5xl"
        containerWidth="w-[70vw]"
        cardHeight="h-[160px]"
        layout="grid"
      />

      {/* Small Laptop View */}
      <ServicesSection
        breakpointClass="hidden lg:hidden sm:hidden md:flex"
        titleSize="text-5xl"
        containerWidth="w-[90vw]"
        cardHeight="h-[230px]"
        layout="separate"
      />

      {/* Laptop View */}
      <ServicesSection
        breakpointClass="2xl:hidden hidden lg:flex sm:hidden md:hidden"
        titleSize="text-5xl"
        containerWidth="w-[90vw]"
        cardHeight="h-[160px]"
        layout="separate"
      />

      {/* 4K View */}
      <ServicesSection
        breakpointClass="hidden 2xl:flex xl:hidden lg:hidden sm:hidden md:hidden"
        titleSize="text-6xl"
        containerWidth="w-[90vw]"
        cardHeight="" // auto height
        layout="separate"
      />
    </main>
  )
}
