'use client'

import Image from 'next/image'
import Link from 'next/link'

export default function AboutPage() {
  const milestones = [
    { year: '2010', event: 'College Established' },
    { year: '2012', event: 'First Batch Graduated' },
    { year: '2015', event: 'New Campus Inaugurated' },
    { year: '2018', event: 'Recognized by PMDC' },
    { year: '2020', event: 'Digital Learning Started' },
    { year: '2024', event: '5000+ Alumni' },
  ]

  const stats = [
    { number: '5000+', label: 'Students', icon: '👨‍🎓' },
    { number: '50+', label: 'Faculty', icon: '👨‍🏫' },
    { number: '20+', label: 'Courses', icon: '📚' },
    { number: '15+', label: 'Years', icon: '⏳' },
  ]

  const values = [
    {
      title: 'Excellence',
      description: 'Striving for the highest standards in education',
      icon: '⭐',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      title: 'Integrity',
      description: 'Honesty and transparency in all we do',
      icon: '🤝',
      color: 'from-green-400 to-emerald-500'
    },
    {
      title: 'Innovation',
      description: 'Embracing modern teaching methods',
      icon: '💡',
      color: 'from-blue-400 to-cyan-500'
    },
    {
      title: 'Compassion',
      description: 'Caring for students and community',
      icon: '❤️',
      color: 'from-pink-400 to-rose-500'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"></div>
        <div className="absolute inset-0 bg-black opacity-50"></div>
        
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            About Us
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Leading paramedical education in Chiniot since 2010
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          {/* Introduction */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                Welcome to Ibne Sina Paramedical College
              </h2>
              <p className="text-gray-300 mb-4 text-lg">
                Ibne Sina Paramedical College Chiniot is a premier institution dedicated to providing quality education in paramedical sciences. Named after the great physician Ibn Sina, we strive to produce skilled healthcare professionals who can serve humanity.
              </p>
              <p className="text-gray-400 mb-6">
                Our college offers state-of-the-art facilities, experienced faculty, and comprehensive training programs that prepare students for successful careers in the healthcare industry.
              </p>
              <div className="flex space-x-4">
                <Link 
                  href="/courses" 
                  className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-pink-500 text-white rounded-lg hover:opacity-90 transition-opacity"
                >
                  Our Courses
                </Link>
                <Link 
                  href="/contact" 
                  className="px-6 py-3 border border-white/30 text-white rounded-lg hover:bg-white/10 transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-pink-500 animate-pulse"></div>
              <div className="absolute inset-2 bg-gray-900 rounded-xl flex items-center justify-center">
                <span className="text-9xl">🏥</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {stats.map((stat, index) => (
              <div key={index} className="text-center bg-gray-800/30 backdrop-blur-sm rounded-xl p-6">
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                  {stat.number}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            <div className="bg-gradient-to-br from-blue-900 to-purple-900 rounded-2xl p-8">
              <h3 className="text-3xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-gray-200 text-lg">
                To provide accessible, affordable, and quality paramedical education that meets international standards and produces competent healthcare professionals.
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-900 to-pink-900 rounded-2xl p-8">
              <h3 className="text-3xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-gray-200 text-lg">
                To become a center of excellence in paramedical education and research, contributing to the healthcare needs of the nation.
              </p>
            </div>
          </div>

          {/* Core Values */}
          <h2 className="text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
            Our Core Values
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {values.map((value, index) => (
              <div key={index} className="group perspective">
                <div className="relative bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 hover:scale-105 transition-all duration-300">
                  <div className={`absolute inset-0 bg-gradient-to-r ${value.color} rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                  <div className="relative">
                    <div className="text-5xl mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      {value.icon}
                    </div>
                    <h3 className={`text-xl font-bold mb-2 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r ${value.color} transition-all duration-300`}>
                      {value.title}
                    </h3>
                    <p className="text-gray-400 group-hover:text-gray-300">
                      {value.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Milestones */}
          <h2 className="text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
            Our Journey
          </h2>

          <div className="relative mb-20">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-yellow-500 to-pink-500"></div>
            
            <div className="space-y-12">
              {milestones.map((item, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col`}>
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'} mb-4 md:mb-0`}>
                    <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 inline-block">
                      <h3 className="text-2xl font-bold text-yellow-500">{item.year}</h3>
                      <p className="text-white">{item.event}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-yellow-500 to-pink-500 rounded-full"></div>
                  <div className="flex-1"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Message from Founder */}
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-3xl p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-48 h-48 bg-gradient-to-br from-yellow-400 to-pink-500 rounded-full flex items-center justify-center">
                <span className="text-7xl">👤</span>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-3xl font-bold text-white mb-2">Hafiz Syed Sajid Hussain</h3>
                <p className="text-yellow-500 mb-4">Founder & Principal</p>
                <p className="text-gray-300 text-lg">
                  "Our commitment is to provide the best paramedical education and produce healthcare professionals who can make a difference. With dedicated faculty and modern facilities, we are shaping the future of healthcare in Pakistan."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}