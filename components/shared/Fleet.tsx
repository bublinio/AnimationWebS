'use client'

import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import { FLEET_DATA } from '@/constant/block'

// Новая экспериментальная цветовая палитра
const colors = {
  background: 'linear-gradient( #0a0a1f 20%, #1e1b4b 50%, #0f172a 100%)',
  card: 'rgba(30, 41, 59, 0.8)',
  cardHover: 'rgba(51, 65, 85, 0.9)',
  accent: '#06b6d4', // cyan
  accentSecondary: '#8b5cf6', // violet
  accentTertiary: '#f59e0b', // amber
  text: '#f8fafc',
  textSecondary: '#cbd5e1',
  border: 'rgba(100, 116, 139, 0.3)',
  borderHover: 'rgba(6, 182, 212, 0.5)',
  success: '#10b981',
  gradientFrom: '#06b6d4',
  gradientVia: '#8b5cf6',
  gradientTo: '#f59e0b',
}

const Fleet = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [selectedVehicle, setSelectedVehicle] = useState(FLEET_DATA[0])

  const getVehicleColor = (vehicleId: number) => {
    const vehicle = FLEET_DATA.find((v) => v.id === vehicleId)
    return vehicle?.color || colors.accent
  }

  return (
    <>
      <section
        className="py-24 min-h-screen relative overflow-hidden"
        style={{
          backgroundImage:
            'linear-gradient( #0a0a1f 10%, #1e1b4b 50%, #0f172a 100%)',

          backgroundColor: '#0f172a',
        }}
        ref={ref}
      >
        {/* Декоративные элементы */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500 rounded-full blur-3xl"></div>
          <div className="absolute top-40 right-20 w-96 h-96 bg-violet-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-amber-500 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Заголовок */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1 }}
          >
            <motion.h2
              className="text-5xl font-black bg-linear-to-r from-cyan-400 via-violet-500 to-amber-400 bg-clip-text text-transparent mb-6 tracking-tight"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Наш автопарк
            </motion.h2>
            <motion.p
              className="text-xl font-light max-w-3xl mx-auto leading-relaxed"
              style={{ color: colors.textSecondary }}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4, duration: 1 }}
            >
              Современный и разнообразный транспорт для любых задач переезда
            </motion.p>
          </motion.div>

          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Левая колонка - выбор транспорта */}
              <motion.div
                className="space-y-6"
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                <h3
                  className="text-2xl font-bold"
                  style={{ color: colors.text }}
                >
                  Выберите транспорт
                </h3>

                {FLEET_DATA.map((vehicle, index) => (
                  <motion.div
                    key={vehicle.id}
                    className={`p-6 rounded-2xl border-2 backdrop-blur-lg cursor-pointer transition-all ${
                      selectedVehicle.id === vehicle.id
                        ? 'shadow-2xl shadow-cyan-500/20'
                        : 'hover:shadow-lg hover:shadow-violet-500/10'
                    }`}
                    style={{
                      backgroundColor:
                        selectedVehicle.id === vehicle.id
                          ? `rgba(30, 41, 59, 0.95)`
                          : colors.card,
                      borderColor:
                        selectedVehicle.id === vehicle.id
                          ? vehicle.color
                          : colors.border,
                      borderWidth:
                        selectedVehicle.id === vehicle.id ? '3px' : '2px',
                    }}
                    whileHover={{
                      scale: 1.02,
                      y: -5,
                      borderColor: vehicle.color,
                    }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedVehicle(vehicle)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <motion.div
                          className="text-3xl"
                          whileHover={{
                            rotate: 360,
                            scale: 1.2,
                          }}
                          transition={{ duration: 0.6 }}
                        >
                          {vehicle.icon}
                        </motion.div>
                        <div>
                          <h4
                            className="text-xl font-semibold"
                            style={{
                              color:
                                selectedVehicle.id === vehicle.id
                                  ? vehicle.color
                                  : colors.text,
                            }}
                          >
                            {vehicle.name}
                          </h4>
                          <p
                            className="text-sm font-medium"
                            style={{
                              color:
                                selectedVehicle.id === vehicle.id
                                  ? `${vehicle.color}dd`
                                  : colors.textSecondary,
                            }}
                          >
                            {vehicle.capacity} • {vehicle.volume}
                          </p>
                        </div>
                      </div>

                      <motion.div
                        className="w-3 h-3 rounded-full"
                        style={{
                          backgroundColor: vehicle.color,
                        }}
                        animate={{
                          scale:
                            selectedVehicle.id === vehicle.id ? [1, 1.5, 1] : 1,
                          boxShadow:
                            selectedVehicle.id === vehicle.id
                              ? `0 0 20px ${vehicle.color}`
                              : 'none',
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </div>

                    {/* Быстрая информация */}
                    <motion.div
                      className="mt-4 grid grid-cols-2 gap-2"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{
                        opacity: selectedVehicle.id === vehicle.id ? 1 : 0,
                        height: selectedVehicle.id === vehicle.id ? 'auto' : 0,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {vehicle.features.slice(0, 2).map((feature, i) => (
                        <div
                          key={i}
                          className="flex items-center space-x-2 text-sm"
                        >
                          <motion.div
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: vehicle.color }}
                            animate={{
                              scale: [1, 1.3, 1],
                            }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              delay: i * 0.2,
                            }}
                          ></motion.div>
                          <span style={{ color: colors.textSecondary }}>
                            {feature}
                          </span>
                        </div>
                      ))}
                    </motion.div>
                  </motion.div>
                ))}

                {/* Дополнительная информация */}
                <motion.div
                  className="p-6 rounded-2xl border backdrop-blur-lg"
                  style={{
                    backgroundColor: 'rgba(30, 41, 59, 0.8)',
                    borderColor: colors.border,
                    borderImage:
                      'linear-gradient(45deg, #06b6d4, #8b5cf6, #f59e0b) 1',
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                >
                  <h4
                    className="text-lg font-semibold mb-4 flex items-center"
                    style={{ color: colors.text }}
                  >
                    <span className="mr-2">✨</span>
                    Преимущества нашего автопарка
                  </h4>
                  <div
                    className="grid grid-cols-2 gap-4 text-sm"
                    style={{ color: colors.textSecondary }}
                  >
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                      <span>Чистые и ухоженные</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-violet-400 rounded-full"></div>
                      <span>Регулярный техосмотр</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                      <span>Страхование груза</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span>Опытные водители</span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Правая колонка - детали выбранного транспорта */}
              <motion.div
                className="space-y-6"
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.8, duration: 0.8 }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedVehicle.id}
                    className="space-y-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    {/* Заголовок и цена */}
                    <div className="flex justify-between items-start">
                      <div>
                        <h3
                          className="text-3xl font-bold"
                          style={{ color: getVehicleColor(selectedVehicle.id) }}
                        >
                          {selectedVehicle.name}
                        </h3>
                        <p
                          className="text-lg mt-2"
                          style={{ color: colors.textSecondary }}
                        >
                          {selectedVehicle.capacity} • {selectedVehicle.volume}
                        </p>
                      </div>
                      <motion.div
                        className="px-4 py-2 rounded-full font-semibold backdrop-blur-sm"
                        style={{
                          background: `linear-gradient(135deg, ${getVehicleColor(
                            selectedVehicle.id
                          )}, ${getVehicleColor(selectedVehicle.id)}dd)`,
                          color: colors.text,
                        }}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3, type: 'spring' }}
                      >
                        {selectedVehicle.price}
                      </motion.div>
                    </div>

                    {/* Описание */}
                    <motion.p
                      className="text-lg leading-relaxed p-4 rounded-xl backdrop-blur-sm"
                      style={{
                        color: colors.textSecondary,
                        backgroundColor: 'rgba(30, 41, 59, 0.5)',
                        borderLeft: `4px solid ${getVehicleColor(
                          selectedVehicle.id
                        )}`,
                      }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      {selectedVehicle.description}
                    </motion.p>

                    {/* Особенности */}
                    <div>
                      <h4
                        className="text-xl font-semibold mb-4"
                        style={{ color: colors.text }}
                      >
                        🚀 Основные особенности
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {selectedVehicle.features.map((feature, index) => (
                          <motion.div
                            key={feature}
                            className="flex items-center space-x-3 p-3 rounded-lg backdrop-blur-sm"
                            style={{
                              backgroundColor: 'rgba(30, 41, 59, 0.6)',
                              border: `1px solid ${colors.border}`,
                            }}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 + index * 0.1 }}
                            whileHover={{
                              borderColor: getVehicleColor(selectedVehicle.id),
                              transform: 'translateX(5px)',
                            }}
                          >
                            <motion.div
                              className="w-2 h-2 rounded-full"
                              style={{
                                backgroundColor: getVehicleColor(
                                  selectedVehicle.id
                                ),
                              }}
                              animate={{
                                scale: [1, 1.5, 1],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: index * 0.2,
                              }}
                            ></motion.div>
                            <span style={{ color: colors.textSecondary }}>
                              {feature}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Подходит для */}
                    <div>
                      <h4
                        className="text-xl font-semibold mb-4"
                        style={{ color: colors.text }}
                      >
                        🏠 Идеально подходит для
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedVehicle.suitableFor.map((item, index) => (
                          <motion.span
                            key={item}
                            className="px-3 py-1 rounded-full text-sm backdrop-blur-sm border"
                            style={{
                              backgroundColor: 'rgba(30, 41, 59, 0.6)',
                              borderColor: colors.border,
                              color: colors.textSecondary,
                            }}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.7 + index * 0.1 }}
                            whileHover={{
                              scale: 1.05,
                              borderColor: getVehicleColor(selectedVehicle.id),
                              backgroundColor: 'rgba(30, 41, 59, 0.8)',
                            }}
                          >
                            {item}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    {/* Кнопка выбора */}
                    <motion.button
                      className="w-full py-4 px-6 rounded-2xl font-bold text-lg text-white shadow-2xl hover:shadow-3xl transition-all backdrop-blur-sm"
                      style={{
                        background: `linear-gradient(135deg, ${getVehicleColor(
                          selectedVehicle.id
                        )}, ${getVehicleColor(selectedVehicle.id)}cc)`,
                        boxShadow: `0 10px 30px ${getVehicleColor(
                          selectedVehicle.id
                        )}40`,
                      }}
                      whileHover={{
                        scale: 1.02,
                        boxShadow: `0 15px 40px ${getVehicleColor(
                          selectedVehicle.id
                        )}60`,
                      }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1 }}
                    >
                      📞 Выбрать {selectedVehicle.name} для переезда
                    </motion.button>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Fleet
