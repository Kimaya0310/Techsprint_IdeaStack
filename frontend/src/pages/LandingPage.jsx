import { Link } from 'react-router-dom'
import { Shield, Scale, Heart, Phone, AlertCircle, BookOpen, FileText, Users } from 'lucide-react'
import { motion } from 'framer-motion'

const LandingPage = () => {
  const features = [
    {
      icon: <AlertCircle className="w-8 h-8" />,
      title: 'Workplace Safety Reporting',
      description: 'Report workplace violations and safety concerns anonymously or with verification.'
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Rights Awareness',
      description: 'Learn about your labor rights in simple, easy-to-understand language.'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Welfare Access',
      description: 'Discover and apply for government welfare schemes you\'re eligible for.'
    },
    {
      icon: <Scale className="w-8 h-8" />,
      title: 'Legal Assistance',
      description: 'Get help with legal complaints, notices, and connect with legal aid services.'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-500 to-primary-700 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              A Digital Platform Protecting<br />
              Informal Workers' Rights & Welfare
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
              Report exploitation, access labor rights, welfare schemes, emergency help, and legal assistance—all in one place.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/onboarding" className="btn-primary bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-4">
                Get Started
              </Link>
              <Link to="/report" className="btn-secondary bg-transparent border-white text-white hover:bg-white/10 text-lg px-8 py-4">
                Report an Issue
              </Link>
              <Link to="/emergency" className="btn-secondary bg-red-600 border-red-600 text-white hover:bg-red-700 text-lg px-8 py-4">
                Emergency Help
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How We Help</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Comprehensive support for informal workers across all aspects of workplace rights and welfare.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card text-center"
              >
                <div className="text-primary-500 mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-gray-100 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold mb-8">Trusted & Secure</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="card text-center">
                <Shield className="w-12 h-12 text-primary-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Secure & Private</h3>
                <p className="text-gray-600">Your data is protected. Anonymous reporting available.</p>
              </div>
              <div className="card text-center">
                <Users className="w-12 h-12 text-primary-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">NGO Partnered</h3>
                <p className="text-gray-600">Verified NGOs and authorities handle your cases.</p>
              </div>
              <div className="card text-center">
                <FileText className="w-12 h-12 text-primary-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Legal Compliance</h3>
                <p className="text-gray-600">Aligned with government labor laws and regulations.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl mb-8 text-primary-100">
              Join thousands of workers protecting their rights and accessing welfare benefits.
            </p>
            <Link to="/onboarding" className="btn-primary bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-4 inline-block">
              Create Your Worker Profile
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default LandingPage

