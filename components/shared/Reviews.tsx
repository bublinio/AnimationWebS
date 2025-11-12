'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { REVIEWS_DATA } from '@/constant/block'

// Дублируем отзывы для бесконечной анимации
const duplicatedReviews = [...REVIEWS_DATA, ...REVIEWS_DATA, ...REVIEWS_DATA]

// Новая цветовая палитра
const colors = {
  background: '#0a0a1f', // Темно-синий вместо фиолетового
  card: '#15152b', // Карточки
  cardHover: '#1e1e3a', // Ховер карточек
  accent: '#3b82f6', // Синий акцент вместо фиолетового
  accentLight: '#60a5fa', // Светлый синий
  text: '#ffffff',
  textSecondary: '#d1d5db',
  border: '#374151',
  borderHover: '#3b82f6',
  rating: '#fbbf24', // Золотой для рейтинга
}

const ReviewCard = ({
  review,
  direction,
}: {
  review: (typeof REVIEWS_DATA)[0]
  direction: 'left' | 'right'
}) => {
  return (
    <motion.div
      className="shrink-0 w-80 rounded-2xl p-6 border mx-4 backdrop-blur-sm"
      style={{
        backgroundColor: colors.card,
        borderColor: colors.border,
      }}
      whileHover={{
        scale: 1.05,
        borderColor: colors.borderHover,
        backgroundColor: colors.cardHover,
        boxShadow: `0 20px 40px rgba(59, 130, 246, 0.2)`,
      }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      {/* Рейтинг */}
      <div className="flex mb-4">
        {[...Array(5)].map((_, i) => (
          <motion.span
            key={i}
            className="text-lg"
            style={{ color: colors.rating }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            ⭐
          </motion.span>
        ))}
      </div>

      {/* Текст отзыва */}
      <p
        className="text-sm leading-relaxed mb-4 line-clamp-4"
        style={{ color: colors.textSecondary }}
      >
        {review.text}
      </p>

      {/* Автор */}
      <div className="border-t pt-4" style={{ borderColor: colors.border }}>
        <h4 className="font-semibold" style={{ color: colors.text }}>
          {review.name}
        </h4>
        <p className="text-sm" style={{ color: colors.accent }}>
          {review.type}
        </p>
      </div>

      {/* Декоративные элементы */}
      <div
        className="absolute top-4 right-4 text-4xl font-black opacity-10"
        style={{ color: colors.accent }}
      >
        ”
      </div>
    </motion.div>
  )
}

const Reviews = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <>
      {/* Плавный переход сверху */}
      
      <section
        className="py-24 min-h-screen relative overflow-hidden bg-linear-to-b from-[#0c0032] to-[#0a0a1f]"
        style={{ backgroundColor: colors.background }}
        ref={ref}
      >
      

        <div className="container mx-auto px-4 relative z-10">
          {/* Заголовок */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1 }}
          >
            <motion.h2
              className="text-5xl font-black bg-linear-to-r from-white via-blue-200 to-blue-300 bg-clip-text text-transparent mb-6 tracking-tight"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Что говорят наши клиенты
            </motion.h2>
            <motion.p
              className="text-xl font-light max-w-3xl mx-auto leading-relaxed"
              style={{ color: colors.textSecondary }}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4, duration: 1 }}
            >
              Более 1000 довольных клиентов доверили нам свои переезды
            </motion.p>
          </motion.div>

          {/* Первая бегущая строка (слева направо) */}
          <div className="relative mb-12">
            <motion.div
              className="flex"
              animate={{
                x: [0, -3840],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: 'loop',
                  duration: 40,
                  ease: 'linear',
                },
              }}
            >
              {duplicatedReviews.map((review, index) => (
                <ReviewCard
                  key={`${review.id}-${index}`}
                  review={review}
                  direction="right"
                />
              ))}
            </motion.div>
          </div>

          {/* Вторая бегущая строка (справа налево) */}
          <div className="relative">
            <motion.div
              className="flex"
              animate={{
                x: [-3840, 0],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: 'loop',
                  duration: 40,
                  ease: 'linear',
                },
              }}
            >
              {duplicatedReviews.map((review, index) => (
                <ReviewCard
                  key={`${review.id}-reverse-${index}`}
                  review={review}
                  direction="left"
                />
              ))}
            </motion.div>
          </div>

          {/* Статистика */}
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
              <motion.div
                className="text-center p-6 rounded-2xl backdrop-blur-sm border"
                style={{
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                }}
                whileHover={{
                  scale: 1.05,
                  borderColor: colors.borderHover,
                  backgroundColor: colors.cardHover,
                }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="text-4xl font-black bg-linear-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-2">
                  1000+
                </div>
                <div style={{ color: colors.textSecondary }}>
                  Успешных переездов
                </div>
              </motion.div>

              <motion.div
                className="text-center p-6 rounded-2xl backdrop-blur-sm border"
                style={{
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                }}
                whileHover={{
                  scale: 1.05,
                  borderColor: colors.borderHover,
                  backgroundColor: colors.cardHover,
                }}
                transition={{ type: 'spring', stiffness: 300, delay: 0.1 }}
              >
                <div className="text-4xl font-black bg-linear-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-2">
                  98%
                </div>
                <div style={{ color: colors.textSecondary }}>
                  Довольных клиентов
                </div>
              </motion.div>

              <motion.div
                className="text-center p-6 rounded-2xl backdrop-blur-sm border"
                style={{
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                }}
                whileHover={{
                  scale: 1.05,
                  borderColor: colors.borderHover,
                  backgroundColor: colors.cardHover,
                }}
                transition={{ type: 'spring', stiffness: 300, delay: 0.2 }}
              >
                <div className="text-4xl font-black bg-linear-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-2">
                  24/7
                </div>
                <div style={{ color: colors.textSecondary }}>
                  Работаем круглосуточно
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default Reviews
