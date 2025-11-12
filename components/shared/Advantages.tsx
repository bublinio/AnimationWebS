'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ADVANTAGES_DATA } from '@/constant/block'

// Новая цветовая палитра
const colors = {
  background: '#0f0824', // Темно-фиолетовый (немного светлее)
  card: '#1a1435', // Карточки
  cardHover: '#2a1f5e', // Ховер карточек
  accent: '#4c1d95', // Основной акцент
  accentLight: '#6d28d9', // Светлый акцент
  text: '#ffffff',
  textSecondary: '#d1d5db',
  border: '#374151',
  borderHover: '#6d28d9',
}

const AdvantageCard = ({
  advantage,
  index,
  isInView,
}: {
  advantage: (typeof ADVANTAGES_DATA)[0]
  index: number
  isInView: boolean
}) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className="group relative h-full"
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        type: 'spring',
        stiffness: 100,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Основная карточка */}
      <motion.div
        className="relative h-full p-8 rounded-2xl border-2 backdrop-blur-sm overflow-hidden flex flex-col"
        style={{
          backgroundColor: colors.card,
          borderColor: isHovered ? colors.borderHover : colors.border,
        }}
        animate={{
          y: isHovered ? -8 : 0,
          scale: isHovered ? 1.02 : 1,
          backgroundColor: isHovered ? colors.cardHover : colors.card,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {/* Анимированный фон */}
        <motion.div
          className="absolute inset-0 bg-linear-to-br from-transparent via-white/5 to-transparent"
          animate={{
            opacity: isHovered ? 1 : 0,
            scale: isHovered ? 1 : 0.8,
          }}
          transition={{ duration: 0.6 }}
        />

        {/* Декоративные уголки */}
        <div
          className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ borderColor: colors.accentLight }}
        />
        <div
          className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ borderColor: colors.accentLight }}
        />
        <div
          className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ borderColor: colors.accentLight }}
        />
        <div
          className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ borderColor: colors.accentLight }}
        />

        {/* Иконка */}
        <motion.div
          className="relative z-10 mb-6 flex justify-center"
          animate={{
            scale: isHovered ? 1.15 : 1,
            rotate: isHovered ? 5 : 0,
          }}
          transition={{
            duration: 0.4,
            type: 'spring',
            stiffness: 200,
          }}
        >
          <div
            className="w-16 h-16 rounded-xl flex items-center justify-center text-2xl border-2"
            style={{
              backgroundColor: isHovered ? colors.accentLight : 'transparent',
              borderColor: isHovered ? colors.accentLight : colors.accent,
            }}
          >
            <motion.span
              animate={{ scale: isHovered ? 1.2 : 1 }}
              transition={{ duration: 0.3 }}
            >
              {advantage.icon}
            </motion.span>
          </div>
        </motion.div>

        {/* Заголовок */}
        <motion.h3
          className="text-xl font-bold text-center mb-4 relative z-10 grow-0"
          style={{ color: colors.text }}
          animate={{
            scale: isHovered ? 1.05 : 1,
          }}
          transition={{ duration: 0.3 }}
        >
          {advantage.title}
        </motion.h3>

        {/* Основное описание */}
        <motion.p
          className="text-base text-center leading-relaxed mb-6 relative z-10 grow"
          style={{ color: colors.textSecondary }}
          animate={{
            opacity: isHovered ? 1 : 0.9,
          }}
        >
          {advantage.description}
        </motion.p>

        {/* Дополнительные фичи */}
        <motion.div
          className="space-y-2 relative z-10 grow-0"
          initial={{ opacity: 0, height: 0 }}
          animate={{
            opacity: isHovered ? 1 : 0,
            height: isHovered ? 'auto' : 0,
          }}
          transition={{ duration: 0.4 }}
        >
          {advantage.features.map((feature, featureIndex) => (
            <motion.div
              key={featureIndex}
              className="flex items-center justify-center gap-2 text-sm"
              style={{ color: colors.textSecondary }}
              initial={{ opacity: 0, x: -10 }}
              animate={{
                opacity: isHovered ? 1 : 0,
                x: isHovered ? 0 : -10,
              }}
              transition={{
                duration: 0.3,
                delay: featureIndex * 0.1,
              }}
            >
              <motion.span
                className="text-green-400"
                animate={{ scale: isHovered ? 1 : 0 }}
                transition={{ duration: 0.2 }}
              >
                ✓
              </motion.span>
              {feature}
            </motion.div>
          ))}
        </motion.div>

        {/* Номер преимущества */}
        <motion.div
          className="absolute top-4 right-4 text-4xl font-black opacity-10"
          style={{ color: colors.accentLight }}
          animate={{
            scale: isHovered ? 1.1 : 1,
            opacity: isHovered ? 0.15 : 0.1,
          }}
        >
          0{advantage.id}
        </motion.div>
      </motion.div>

      {/* Тень при ховере */}
      <motion.div
        className="absolute inset-0 rounded-2xl blur-xl opacity-0 group-hover:opacity-30 -z-10"
        style={{ backgroundColor: colors.accentLight }}
        animate={{
          scale: isHovered ? 1.05 : 1,
        }}
        transition={{ duration: 0.6 }}
      />
    </motion.div>
  )
}

export default function Advantages() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  // Анимация для появления сетки
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  return (
    <>
      {/* <div className="w-full h-64 bg-gradient-to-b from-[#0b002c] via-[#0d002f] to-[#0f0824]" /> */}
      <section
        className="py-24 min-h-screen bg-linear-to-b from-[#0c0032] to-[#0f0824]"
        style={{ backgroundColor: colors.background }}
        ref={ref}
      >
        <div className="container mx-auto px-4">
          {/* Заголовок секции */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1 }}
          >
            <motion.h2
              className="text-5xl font-black bg-linear-to-r from-white via-gray-300 to-gray-400 bg-clip-text text-transparent mb-6 tracking-tight"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Почему выбирают именно нас?
            </motion.h2>
            <motion.p
              className="text-xl text-gray-400 font-light max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4, duration: 1 }}
            >
              Мы превращаем сложный процесс переезда в комфортный и
              предсказуемый опыт
            </motion.p>
          </motion.div>

          {/* Сетка преимуществ */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            {ADVANTAGES_DATA.map((advantage, index) => (
              <div key={advantage.id} className="flex">
                <AdvantageCard
                  advantage={advantage}
                  index={index}
                  isInView={isInView}
                />
              </div>
            ))}
          </motion.div>

          {/* Дополнительная информация */}
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            <div
              className="inline-flex items-center gap-6 px-8 py-4 rounded-xl border-2"
              style={{
                backgroundColor: colors.card,
                borderColor: colors.border,
              }}
            >
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: 'reverse',
                }}
              >
                <span className="text-2xl">🚀</span>
              </motion.div>
              <p className="text-lg font-medium" style={{ color: colors.text }}>
                Более{' '}
                <span style={{ color: colors.accentLight, fontWeight: 'bold' }}>
                  1000+
                </span>{' '}
                успешных переездов
              </p>
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  delay: 0.5,
                }}
              >
                <span className="text-2xl">⭐</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
