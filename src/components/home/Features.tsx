'use client'

export default function Features() {
  const features = [
    {
      icon: '🏥',
      title: 'Modern Labs',
      description: 'State-of-the-art laboratories with latest equipment',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: '👨‍⚕️',
      title: 'Expert Faculty',
      description: 'Highly qualified and experienced teaching staff',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: '📚',
      title: 'Quality Education',
      description: 'Comprehensive curriculum with modern teaching methods',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: '💼',
      title: 'Job Placement',
      description: '100% placement assistance in top hospitals',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: '🔬',
      title: 'Research Facilities',
      description: 'Advanced research labs and equipment',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: '🌍',
      title: 'Global Standards',
      description: 'International quality education standards',
      color: 'from-teal-500 to-blue-500',
    }
  ]

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
            Why Choose Us
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            We provide the best paramedical education with modern facilities
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 hover:scale-105 transition-all duration-300"
            >
              {/* Gradient Border */}
              <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              
              {/* Content */}
              <div className="relative bg-gray-900 rounded-lg p-6 h-full">
                {/* Icon */}
                <div className={`text-5xl mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  {feature.icon}
                </div>
                
                {/* Title */}
                <h3 className={`text-xl font-bold mb-2 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r ${feature.color} transition-all duration-300`}>
                  {feature.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-400">15+</div>
            <div className="text-gray-400">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-pink-400">5000+</div>
            <div className="text-gray-400">Happy Students</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400">50+</div>
            <div className="text-gray-400">Expert Faculty</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-400">100%</div>
            <div className="text-gray-400">Placement</div>
          </div>
        </div>
      </div>
    </section>
  )
}