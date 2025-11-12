'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

export default function Contacts() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    description: '',
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Здесь будет отправка формы
  }

  return (
    <>
      {/* Плавный переход сверху */}
      <div className="w-full h-32 bg-gradient-to-b from-[#0b002c] to-[#0c0032]" />

      <section className="py-20 min-h-screen relative bg-[#0c0032]" ref={ref}>
        <div className="container mx-auto px-4 relative z-10">
          {/* Заголовок */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1 }}
          >
            <motion.h2
              className="text-4xl md:text-5xl font-black text-white mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Готовы начать переезд?
            </motion.h2>
            <motion.p
              className="text-xl text-gray-300 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4, duration: 1 }}
            >
              Свяжитесь с нами любым удобным способом или оставьте заявку прямо
              на сайте
            </motion.p>
          </motion.div>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Левая колонка - Контакты */}
              <motion.div
                className="space-y-8"
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                <h3 className="text-2xl font-bold text-white mb-6">
                  Наши контакты
                </h3>

                {/* Контактные данные */}
                <div className="space-y-6">
                  {/* Телефон */}
                  <motion.div
                    className="flex items-center space-x-4 p-4 bg-[#1a1435] rounded-xl border border-[#3500d3]"
                    whileHover={{ scale: 1.02, borderColor: '#fff' }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <div className="text-2xl">📞</div>
                    <div>
                      <h4 className="font-semibold text-white">Телефон</h4>
                      <a
                        href="tel:+74951234567"
                        className="text-blue-400 hover:text-blue-300 transition-colors text-lg"
                      >
                        +7 (495) 123-45-67
                      </a>
                    </div>
                  </motion.div>

                  {/* Email */}
                  <motion.div
                    className="flex items-center space-x-4 p-4 bg-[#1a1435] rounded-xl border border-[#3500d3]"
                    whileHover={{ scale: 1.02, borderColor: '#fff' }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <div className="text-2xl">📧</div>
                    <div>
                      <h4 className="font-semibold text-white">Email</h4>
                      <a
                        href="mailto:info@pereezd-profi.ru"
                        className="text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        info@pereezd-profi.ru
                      </a>
                    </div>
                  </motion.div>

                  {/* График работы */}
                  <motion.div
                    className="flex items-center space-x-4 p-4 bg-[#1a1435] rounded-xl border border-[#3500d3]"
                    whileHover={{ scale: 1.02, borderColor: '#fff' }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <div className="text-2xl">🕒</div>
                    <div>
                      <h4 className="font-semibold text-white">
                        График работы
                      </h4>
                      <p className="text-gray-300">
                        Круглосуточно, без выходных
                      </p>
                    </div>
                  </motion.div>

                  {/* Адрес */}
                  <motion.div
                    className="flex items-center space-x-4 p-4 bg-[#1a1435] rounded-xl border border-[#3500d3]"
                    whileHover={{ scale: 1.02, borderColor: '#fff' }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <div className="text-2xl">📍</div>
                    <div>
                      <h4 className="font-semibold text-white">Адрес офиса</h4>
                      <p className="text-gray-300">
                        г. Москва, ул. Транспортная, д. 10
                        <br />
                        <span className="text-sm text-gray-400">
                          (для юридических вопросов)
                        </span>
                      </p>
                    </div>
                  </motion.div>
                </div>

                {/* Мессенджеры */}
                <motion.div
                  className="p-6 bg-[#1a1435] rounded-xl border border-[#3500d3]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                >
                  <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
                    <span className="mr-2">💬</span>
                    Мессенджеры
                  </h4>
                  <p className="text-gray-300 mb-4">
                    Ответим в течение 5 минут!
                  </p>
                  <div className="flex space-x-4">
                    <motion.a
                      href=""
                      className="flex-1 py-3 px-4 text-center bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      WhatsApp
                    </motion.a>
                    <motion.a
                      href=""
                      className="flex-1 py-3 px-4 text-center bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Telegram
                    </motion.a>
                  </div>
                </motion.div>
              </motion.div>

              {/* Правая колонка - Форма заказа */}
              <motion.div
                className="space-y-8"
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.8, duration: 0.8 }}
              >
                <h3 className="text-2xl font-bold text-white mb-6">
                  Форма заказа
                </h3>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Имя */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                  >
                    <label
                      htmlFor="name"
                      className="block text-white text-lg font-medium mb-3"
                    >
                      👤 Ваше имя
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        handleInputChange('name', e.target.value)
                      }
                      placeholder="Введите ваше имя"
                      className="w-full px-4 py-3 rounded-xl border-2 bg-[#1a1435] border-[#3500d3] text-white placeholder-gray-400 focus:border-white focus:outline-none transition-colors"
                      required
                    />
                  </motion.div>

                  {/* Телефон */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1 }}
                  >
                    <label
                      htmlFor="phone"
                      className="block text-white text-lg font-medium mb-3"
                    >
                      📞 Ваш телефон
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        handleInputChange('phone', e.target.value)
                      }
                      placeholder="+7 (___) ___-__-__"
                      className="w-full px-4 py-3 rounded-xl border-2 bg-[#1a1435] border-[#3500d3] text-white placeholder-gray-400 focus:border-white focus:outline-none transition-colors"
                      required
                    />
                  </motion.div>

                  {/* Описание заказа */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 }}
                  >
                    <label
                      htmlFor="description"
                      className="block text-white text-lg font-medium mb-3"
                    >
                      📝 Описание заказа
                    </label>
                    <textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) =>
                        handleInputChange('description', e.target.value)
                      }
                      placeholder="Переезд 2-к.кв. с ул. Ленина на ул. Мира"
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border-2 bg-[#1a1435] border-[#3500d3] text-white placeholder-gray-400 focus:border-white focus:outline-none transition-colors resize-none"
                    />
                  </motion.div>

                  {/* Кнопка отправки */}
                  <motion.button
                    type="submit"
                    className="w-full py-4 px-6 rounded-2xl font-bold text-lg bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.4 }}
                  >
                    ✅ Заказать переезд со скидкой 10%
                  </motion.button>
                </form>

                {/* Дополнительная информация */}
                <motion.div
                  className="p-6 bg-[#1a1435] rounded-xl border border-[#3500d3]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.6 }}
                >
                  <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
                    <span className="text-green-400 mr-2">⚡</span>
                    Что вы получаете?
                  </h4>
                  <ul className="text-gray-300 space-y-2 text-sm">
                    <li>• Бесплатный расчет стоимости</li>
                    <li>• Профессиональную команду грузчиков</li>
                    <li>• Все необходимые упаковочные материалы</li>
                    <li>• Страхование груза до 100 000 ₽</li>
                    <li>• Фиксированную цену по договору</li>
                  </ul>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Плавный переход снизу */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0c0032] to-transparent" />
      </section>
    </>
  )
}
