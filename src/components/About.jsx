import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const technologies = [
    'React',
    'Node.js',
    'JavaScript',
    'TypeScript',
    'Tailwind CSS',
    'Express.js',
    'MongoDB',
    'PostgreSQL',
    'Git',
    'Vite',
    'Next.js',
    'REST APIs',
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <section
      id="about"
      ref={ref}
      className="min-h-screen py-32 px-6 sm:px-8 lg:px-12 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Hakkımda
          </h2>
          <div className="w-20 h-0.5 bg-gray-900 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-700 leading-relaxed">
              Hem frontend hem de backend geliştirme konusunda güçlü bir temele sahip,
              tutkulu bir web geliştiricisiyim. Karmaşık problemleri basit, güzel ve
              sezgisel çözümlere dönüştürmeyi seviyorum.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Yaklaşımım temiz kod, modern tasarım prensipleri ve kullanıcı deneyimine
              odaklanmayı birleştiriyor. Web geliştirmenin ön saflarında kalmak için
              sürekli yeni teknolojiler ve en iyi uygulamalar öğreniyorum.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Kod yazmadığım zamanlarda açık kaynak projelere katkıda bulunmayı ve
              geliştirici topluluğuyla bilgi paylaşmayı seviyorum.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="space-y-6"
          >
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Teknolojiler & Araçlar
            </h3>
            <div className="flex flex-wrap gap-3">
              {technologies.map((tech, index) => (
                <motion.span
                  key={tech}
                  variants={itemVariants}
                  className="px-4 py-2 bg-gray-100 text-gray-800 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About

