'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 animate-gradient"></div>
        
        {/* 3D Floating Shapes */}
        <div className="absolute inset-0 perspective">
          <div 
            className="absolute top-20 left-20 w-64 h-64 bg-yellow-400/30 rounded-full filter blur-3xl animate-float"
            style={{ transform: `translateX(${mousePosition.x}px) translateY(${mousePosition.y}px)` }}
          ></div>
          <div 
            className="absolute bottom-20 right-20 w-96 h-96 bg-pink-400/30 rounded-full filter blur-3xl animate-float"
            style={{ transform: `translateX(${-mousePosition.x}px) translateY(${-mousePosition.y}px)`, animationDelay: '2s' }}
          ></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-400/30 rounded-full filter blur-3xl animate-pulse-slow"></div>
        </div>

        {/* 3D Grid */}
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
          transform: `perspective(500px) rotateX(60deg) scale(2)`,
        }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 perspective">
        <div 
          className="preserve-3d"
          style={{ transform: `rotateX(${mousePosition.y * 0.5}deg) rotateY(${mousePosition.x * 0.5}deg)` }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-green-400 to-blue-400 animate-float inline-block">
              Ibne Sina
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-red-400 to-orange-400 animate-float inline-block" style={{animationDelay: '0.5s'}}>
              Paramedical College
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto animate-pulse-slow">
            Excellence in Healthcare Education | State-of-the-art Facilities | Experienced Faculty
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/courses"
              className="group relative px-8 py-4 bg-gradient-to-r from-yellow-400 to-pink-500 text-white font-bold rounded-lg overflow-hidden transform hover:scale-105 transition-all duration-300"
            >
              <span className="relative z-10">Explore Courses</span>
              <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
            </Link>
            
            <Link
              href="/contact"
              className="group relative px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg overflow-hidden transform hover:scale-105 transition-all duration-300"
            >
              <span className="relative z-10">Contact Us</span>
              <span className="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            {[
              { number: '500+', label: 'Students', icon: '👨‍🎓' },
              { number: '50+', label: 'Faculty', icon: '👨‍🏫' },
              { number: '20+', label: 'Courses', icon: '📚' },
              { number: '95%', label: 'Placement', icon: '🎯' },
            ].map((stat, index) => (
              <div key={index} className="text-center group perspective">
                <div className="text-4xl mb-2 transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-400">
                  {stat.number}
                </div>
                <div className="text-white/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}