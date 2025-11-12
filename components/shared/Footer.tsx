'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#0c0032] border-t border-[#3500d3]">
      {/* Основной контент подвала */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Колонка 1: Логотип и описание */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="mb-4">
              <h3 className="text-2xl font-bold text-white mb-2">
                Переезд Профи
              </h3>
              <p className="text-gray-300 text-sm">
                Ваш надежный партнер в переезде
              </p>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Профессиональные услуги по переезду квартир, офисов и дач.
              Работаем быстро, аккуратно и по фиксированной цене.
            </p>
          </motion.div>

          {/* Колонка 2: Контакты */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold text-white mb-4">Контакты</h4>
            <div className="space-y-3">
              <div>
                <p className="text-gray-300 text-sm font-medium">Телефон</p>
                <a
                  href="tel:+74951234567"
                  className="text-blue-400 hover:text-blue-300 transition-colors text-sm"
                >
                  +7 (495) 123-45-67
                </a>
              </div>
              <div>
                <p className="text-gray-300 text-sm font-medium">Email</p>
                <a
                  href="mailto:info@pereezd-profi.ru"
                  className="text-blue-400 hover:text-blue-300 transition-colors text-sm"
                >
                  info@pereezd-profi.ru
                </a>
              </div>
              <div>
                <p className="text-gray-300 text-sm font-medium">
                  График работы
                </p>
                <p className="text-gray-400 text-sm">
                  Круглосуточно, без выходных
                </p>
              </div>
            </div>
          </motion.div>

          {/* Колонка 3: Навигация */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold text-white mb-4">Навигация</h4>
            <nav className="space-y-2">
              {['Услуги', 'О нас', 'Отзывы', 'Контакты', 'Блог'].map((item) => (
                <Link
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block text-gray-400 hover:text-white transition-colors text-sm"
                >
                  {item}
                </Link>
              ))}
            </nav>
          </motion.div>

          {/* Колонка 4: Социальные сети */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-lg font-semibold text-white mb-4">
              Мы в соцсетях
            </h4>
            <p className="text-gray-400 text-sm mb-4">
              Подписывайтесь на наши будни и отзывы!
            </p>
            <div className="flex space-x-4">
              {[
                { name: 'Instagram', icon: '📸', color: 'hover:text-pink-400' },
                { name: 'VK', icon: '👥', color: 'hover:text-blue-400' },
                { name: 'YouTube', icon: '🎥', color: 'hover:text-red-400' },
              ].map((social) => (
                <motion.a
                  key={social.name}
                  href="#"
                  className={`text-2xl text-gray-400 ${social.color} transition-colors`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Разделительная линия */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="border-t border-gray-700 my-8"
        />

        {/* Нижняя часть подвала */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* Левая часть: Юридическая информация */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="space-y-2">
              <p className="text-gray-400 text-xs">
                ООО &quot;Переезд Профи&quot;
              </p>
              <p className="text-gray-400 text-xs">
                ИНН 1234567890, ОГРН 1234567890123
              </p>
              <Link
                href="/privacy"
                className="text-blue-400 hover:text-blue-300 transition-colors text-xs"
              >
                Политика конфиденциальности
              </Link>
            </div>
          </motion.div>

          {/* Правая часть: Копирайт */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-right"
          >
            <p className="text-gray-400 text-sm">
              © {currentYear} Переезд Профи. Все права защищены.
            </p>
            <p className="text-gray-500 text-xs mt-1">
              Сделано с ❤️ для вашего комфортного переезда
            </p>
          </motion.div>
        </div>

        {/* Дополнительная информация для мобильных */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 pt-6 border-t border-gray-800 md:hidden"
        >
          <div className="text-center space-y-3">
            <div className="flex justify-center space-x-4">
              <a
                href="tel:+74951234567"
                className="bg-[#3500d3] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#2a00a8] transition-colors"
              >
                📞 Позвонить
              </a>
              <a
                href="mailto:info@pereezd-profi.ru"
                className="border border-[#3500d3] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#3500d3] transition-colors"
              >
                ✉️ Написать
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Декоративный элемент внизу */}
      <div className="bg-[#0a0028] py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-gray-500 text-xs">
            <span>Профессиональные грузоперевозки</span>
            <span>Работаем по всей Москве и области</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
