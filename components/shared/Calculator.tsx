'use client'

import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import { CALCULATOR_DATA } from '@/constant/block'

const Calculator = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  // Состояния для формы
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    type: '',
    rooms: '',
    services: [] as string[],
    hasElevator: '',
    floor: '',
  })

  const [calculatedPrice, setCalculatedPrice] = useState<number | null>(null)
  const [isCalculating, setIsCalculating] = useState(false)

  // Обработчики
  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleServiceToggle = (service: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }))
  }

  // Расчет стоимости (упрощенный)
  const calculatePrice = async () => {
    setIsCalculating(true)

    // Имитация расчета
    await new Promise((resolve) => setTimeout(resolve, 1500))

    let basePrice = 0

    // Базовая цена по типу переезда
    switch (formData.type) {
      case 'apartment':
        basePrice = 5000
        break
      case 'office':
        basePrice = 15000
        break
      case 'country':
        basePrice = 8000
        break
      default:
        basePrice = 7000
    }

    // Надбавка за комнаты
    switch (formData.rooms) {
      case '1':
        basePrice += 2000
        break
      case '2':
        basePrice += 4000
        break
      case '3':
        basePrice += 6000
        break
      case '4':
        basePrice += 8000
        break
      case 'large':
        basePrice += 12000
        break
    }

    // Надбавка за услуги
    if (formData.services.includes('packing')) basePrice += 3000
    if (formData.services.includes('loaders')) basePrice += 4000
    if (formData.services.includes('disassembly')) basePrice += 2000
    if (formData.services.includes('assembly')) basePrice += 2000

    // Надбавка за этаж без лифта
    if (formData.hasElevator === 'no') basePrice += 2000

    setCalculatedPrice(basePrice)
    setIsCalculating(false)
  }

  const resetCalculator = () => {
    setFormData({
      from: '',
      to: '',
      type: '',
      rooms: '',
      services: [],
      hasElevator: '',
      floor: '',
    })
    setCalculatedPrice(null)
  }

  return (
    <>
      {/* Плавный переход сверху */}

      <section
        className="py-24 min-h-screen relative bg-linear-to-b from-[#0f0824] to-[#0c0032]"
        style={{ backgroundColor: '#0f0824' }}
        ref={ref}
      >
        {/* Внутренний градиент */}
        <div className="absolute top-0 left-0 w-full h-32 bg-linear-to-b from-[#0f0824] to-transparent opacity-80" />

        <div className="container mx-auto px-4">
          {/* Заголовок */}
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
              Рассчитайте стоимость переезда
            </motion.h2>
            <motion.p
              className="text-xl text-gray-400 font-light max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4, duration: 1 }}
            >
              Получите предварительный расчет за 2 минуты. Точная стоимость
              будет подтверждена менеджером.
            </motion.p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Левая колонка - форма */}
              <motion.div
                className="space-y-8"
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                {/* Пункт отправления */}
                <div>
                  <label className="block text-white text-lg font-medium mb-3">
                    📍 Пункт отправления
                  </label>
                  <input
                    type="text"
                    value={formData.from}
                    onChange={(e) => handleInputChange('from', e.target.value)}
                    placeholder="ул. Ленина, д. 10"
                    className="w-full px-4 py-3 rounded-xl border-2 bg-[#1a1435] border-[#374151] text-white placeholder-gray-400 focus:border-[#6d28d9] focus:outline-none transition-colors"
                  />
                </div>

                {/* Пункт назначения */}
                <div>
                  <label className="block text-white text-lg font-medium mb-3">
                    🎯 Пункт назначения
                  </label>
                  <input
                    type="text"
                    value={formData.to}
                    onChange={(e) => handleInputChange('to', e.target.value)}
                    placeholder="ул. Мира, д. 25"
                    className="w-full px-4 py-3 rounded-xl border-2 bg-[#1a1435] border-[#374151] text-white placeholder-gray-400 focus:border-[#6d28d9] focus:outline-none transition-colors"
                  />
                </div>

                {/* Тип переезда */}
                <div>
                  <label className="block text-white text-lg font-medium mb-3">
                    🏠 Тип переезда
                  </label>
                  <select
                    aria-label="Выберите тип переезда"
                    value={formData.type}
                    onChange={(e) => handleInputChange('type', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 bg-[#1a1435] border-[#374151] text-white focus:border-[#6d28d9] focus:outline-none transition-colors"
                  >
                    <option value="">Выберите тип</option>
                    {CALCULATOR_DATA.moveTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Комнатность/площадь */}
                <div>
                  <label className="block text-white text-lg font-medium mb-3">
                    📏 Объем/Комнатность
                  </label>
                  <select
                    aria-label="Выберите объем или комнатность"
                    value={formData.rooms}
                    onChange={(e) => handleInputChange('rooms', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 bg-[#1a1435] border-[#374151] text-white focus:border-[#6d28d9] focus:outline-none transition-colors"
                  >
                    <option value="">Выберите вариант</option>
                    {CALCULATOR_DATA.roomOptions.map((room) => (
                      <option key={room.value} value={room.value}>
                        {room.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Дополнительные услуги */}
                <div>
                  <label className="block text-white text-lg font-medium mb-3">
                    🛠️ Дополнительные услуги
                  </label>
                  <div className="space-y-3">
                    {CALCULATOR_DATA.serviceOptions.map((service) => (
                      <motion.label
                        key={service.value}
                        className="flex items-center space-x-3 cursor-pointer group"
                        whileHover={{ x: 5 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                      >
                        <input
                          type="checkbox"
                          aria-label={service.label}
                          checked={formData.services.includes(service.value)}
                          onChange={() => handleServiceToggle(service.value)}
                          className="w-5 h-5 text-[#6d28d9] bg-[#1a1435] border-2 border-[#374151] rounded focus:ring-[#6d28d9]"
                        />
                        <span className="text-gray-300 group-hover:text-white transition-colors">
                          {service.label}
                        </span>
                      </motion.label>
                    ))}
                  </div>
                </div>

                {/* Наличие лифта */}
                <div>
                  <label className="block text-white text-lg font-medium mb-3">
                    🏢 Лифт в доме
                  </label>
                  <div className="flex space-x-4">
                    {[
                      { value: 'yes', label: 'Есть лифт' },
                      { value: 'no', label: 'Нет лифта' },
                    ].map((option) => (
                      <motion.label
                        key={option.value}
                        className="flex items-center space-x-2 cursor-pointer"
                        whileHover={{ scale: 1.05 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                      >
                        <input
                          aria-label="Адрес пункта отправления"
                          type="radio"
                          name="elevator"
                          value={option.value}
                          checked={formData.hasElevator === option.value}
                          onChange={(e) =>
                            handleInputChange('hasElevator', e.target.value)
                          }
                          className="w-4 h-4 text-[#6d28d9] bg-[#1a1435] border-2 border-[#374151]"
                        />
                        <span className="text-gray-300">{option.label}</span>
                      </motion.label>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Правая колонка - результат и кнопка */}
              <motion.div
                className="space-y-8"
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.8, duration: 0.8 }}
              >
                {/* Блок с результатом */}
                <AnimatePresence>
                  {calculatedPrice !== null && (
                    <motion.div
                      className="p-8 rounded-2xl border-2 bg-[#1a1435] border-[#6d28d9]"
                      initial={{ opacity: 0, scale: 0.8, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8, y: -20 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <h3 className="text-2xl font-bold text-white mb-4 text-center">
                        Предварительный расчет
                      </h3>
                      <div className="text-center mb-6">
                        <motion.div
                          className="text-4xl font-black bg-linear-to-r from-[#6d28d9] to-[#4c1d95] bg-clip-text text-transparent"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{
                            delay: 0.3,
                            type: 'spring',
                            stiffness: 200,
                          }}
                        >
                          {calculatedPrice.toLocaleString()} ₽
                        </motion.div>
                        <p className="text-gray-400 text-sm mt-2">
                          *Окончательная стоимость будет уточнена менеджером
                        </p>
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between text-gray-300">
                          <span>Базовая стоимость:</span>
                          <span>
                            {(calculatedPrice * 0.7).toLocaleString()} ₽
                          </span>
                        </div>
                        <div className="flex justify-between text-gray-300">
                          <span>Доп. услуги:</span>
                          <span>
                            {(calculatedPrice * 0.3).toLocaleString()} ₽
                          </span>
                        </div>
                        <div className="border-t border-gray-600 pt-3 flex justify-between text-white font-bold">
                          <span>Итого:</span>
                          <span>{calculatedPrice.toLocaleString()} ₽</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Кнопка расчета */}
                <motion.button
                  onClick={calculatedPrice ? resetCalculator : calculatePrice}
                  disabled={
                    isCalculating || (!formData.type && !calculatedPrice)
                  }
                  className={`w-full py-4 px-8 rounded-2xl font-bold text-lg transition-all duration-300 ${
                    isCalculating
                      ? 'bg-gray-600 cursor-not-allowed'
                      : 'bg-linear-to-r from-[#6d28d9] to-[#4c1d95] hover:from-[#7c3aed] hover:to-[#5b21b6] shadow-lg hover:shadow-xl'
                  }`}
                  whileHover={
                    !isCalculating && !calculatedPrice ? { scale: 1.02 } : {}
                  }
                  whileTap={!isCalculating ? { scale: 0.98 } : {}}
                  animate={
                    isCalculating
                      ? {
                          background: ['#6d28d9', '#4c1d95', '#6d28d9'],
                          transition: { duration: 1.5, repeat: Infinity },
                        }
                      : {}
                  }
                >
                  {isCalculating ? (
                    <div className="flex items-center justify-center space-x-2">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      />
                      <span>Рассчитываем...</span>
                    </div>
                  ) : calculatedPrice ? (
                    '🔄 Новый расчет'
                  ) : (
                    '🚀 Рассчитать стоимость'
                  )}
                </motion.button>

                {/* Информационный блок */}
                <motion.div
                  className="p-6 rounded-2xl bg-[#1a1435] border border-[#374151]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                >
                  <h4 className="text-white font-bold mb-3 flex items-center">
                    <span className="text-[#6d28d9] mr-2">💡</span>
                    Что входит в расчет?
                  </h4>
                  <ul className="text-gray-400 space-y-2 text-sm">
                    <li>• Работа профессиональных грузчиков</li>
                    <li>• Аренда специализированного транспорта</li>
                    <li>• Упаковочные материалы</li>
                    <li>• Страхование груза</li>
                    <li>• Подъем на этаж</li>
                  </ul>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Calculator
