'use client'

import { motion, useInView, useAnimation } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { HOW_WE_WORK_DATA } from '@/constant/block'

interface StepCardProps {
  step: (typeof HOW_WE_WORK_DATA)[0]
  index: number
  isInView: boolean
  delay: number
}

const StepCard = ({ step, index, isInView, delay }: StepCardProps) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className={`flex flex-col md:flex-row gap-8 mb-16 relative ${
        index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Иконка */}
      <div className="shrink-0 relative z-10 mx-auto md:mx-0">
        <motion.div
          className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-bold border-4 shadow-lg relative overflow-hidden"
          style={{
            backgroundColor: isHovered ? '#3500d3' : '#282828',
            borderColor: isHovered ? '#ffffff' : '#3500d3',
          }}
          animate={{
            scale: isHovered ? 1.1 : 1,
            rotate: isHovered ? 5 : 0,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 15 }}
        >
          {/* Свечение при ховере */}
          {isHovered && (
            <motion.div
              className="absolute inset-0 rounded-full bg-white opacity-20"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            />
          )}
          {step.icon}
        </motion.div>
      </div>

      {/* Текстовая карточка */}
      <motion.div
        className={`flex-1 p-8 rounded-2xl shadow-lg text-center md:text-left border-2 backdrop-blur-sm ${
          index % 2 === 0 ? 'md:text-left' : 'md:text-right'
        }`}
        style={{
          backgroundColor: isHovered ? '#3500d3' : '#282828',
          borderColor: isHovered ? '#ffffff' : '#3500d3',
        }}
        animate={{
          y: isHovered ? -8 : 0,
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      >
        {/* Декоративный элемент */}
        <motion.div
          className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-white to-transparent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isHovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        />

        {/* Заголовок с иконкой */}
        <div
          className={`flex items-center gap-3 mb-4 ${
            index % 2 === 0 ? 'justify-start' : 'justify-end'
          } ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}
        >
          {index % 2 === 0 && (
            <motion.div
              animate={{ rotate: isHovered ? 360 : 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-2xl">{step.icon}</span>
            </motion.div>
          )}
          <h3 className="text-2xl font-bold bg-linear-to-r from-white to-gray-300 bg-clip-text text-transparent">
            {step.title}
          </h3>
          {index % 2 !== 0 && (
            <motion.div
              animate={{ rotate: isHovered ? -360 : 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-2xl">{step.icon}</span>
            </motion.div>
          )}
        </div>

        {/* Описание с улучшенной типографикой */}
        <motion.p
          className="text-gray-200 leading-8 text-lg font-light tracking-wide"
          animate={{
            opacity: isHovered ? 1 : 0.9,
            x: isHovered ? (index % 2 === 0 ? 5 : -5) : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          {step.description}
        </motion.p>

        {/* Номер шага в углу */}
        <motion.div
          className="absolute bottom-4 right-4 text-4xl font-black opacity-20"
          style={{ color: isHovered ? '#ffffff' : '#3500d3' }}
          animate={{ scale: isHovered ? 1.2 : 1 }}
        >
          0{step.number}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default function HowWeWork() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const lineControls = useAnimation()

  useEffect(() => {
    if (isInView) {
      lineControls.start({
        scaleY: 1,
        transition: { duration: 7, ease: 'easeInOut' },
      })
    }
  }, [isInView, lineControls])
  return (
    <section
      className="py-24 min-h-screen"
      style={{ backgroundColor: '#0c0032' }}
      ref={ref}
    >
      <div className="container mx-auto px-4">
        {/* Заголовок с улучшенной типографикой */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2 }}
        >
          <h2 className="text-6xl font-black bg-linear-to-r from-white via-gray-300 to-gray-400 bg-clip-text text-transparent mb-6 tracking-tight">
            Всего 5 шагов до нового дома
          </h2>
          <motion.p
            className="text-xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Процесс переезда, который превращает стресс в удовольствие
          </motion.p>
        </motion.div>

        <div className="relative max-w-6xl mx-auto">
          {/* Центральная линия */}
          <motion.div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 transform -translate-x-1/2 z-0 rounded-full"
            style={{
              background:
                'linear-gradient(to bottom, #3500d3, #240090, #3500d3)',
            }}
            initial={{ scaleY: 0, transformOrigin: 'top' }}
            animate={lineControls}
          />

          {/* Контейнер для шагов */}
          <div className="relative z-10">
            {HOW_WE_WORK_DATA.map((step, index) => (
              <StepCard
                key={step.number}
                step={step}
                index={index}
                isInView={isInView}
                delay={1.5 + index * 1}
              />
            ))}
          </div>
        </div>

        {/* Футер блока */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 6, duration: 1 }}
        >
          <motion.p
            className="text-2xl font-light text-gray-300 italic mb-4"
            animate={{
              backgroundPosition: ['0%', '100%', '0%'],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              background: 'linear-gradient(90deg, #ffffff, #3500d3, #ffffff)',
              backgroundSize: '200% auto',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
            }}
          >
            И ваш переезд становится приятным путешествием!
          </motion.p>
          <p className="text-gray-500 text-sm font-mono">
            Профессионально • Надежно • Без стресса
          </p>
        </motion.div>
      </div>
    </section>
  )
}
