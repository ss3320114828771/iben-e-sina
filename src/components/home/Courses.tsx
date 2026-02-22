'use client'

import Link from 'next/link'
import { useState } from 'react'

interface Course {
  id: number
  name: string
  duration: string
  eligibility: string
  seats: number
  fee: string
  icon: string
  color: string
  description: string
}

export default function Courses() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  const courses: Course[] = [
    {
      id: 1,
      name: 'Medical Lab Technology',
      duration: '2 Years',
      eligibility: 'F.Sc (Pre-Medical)',
      seats: 50,
      fee: '45,000/semester',
      icon: '🔬',
      color: 'from-blue-500 to-cyan-500',
      description: 'Comprehensive training in clinical laboratory procedures and diagnostics'
    },
    {
      id: 2,
      name: 'Radiology & Imaging',
      duration: '2 Years',
      eligibility: 'F.Sc (Pre-Medical)',
      seats: 40,
      fee: '50,000/semester',
      icon: '📡',
      color: 'from-purple-500 to-pink-500',
      description: 'Specialized education in medical imaging and radiation technology'
    },
    {
      id: 3,
      name: 'Operation Theater Tech',
      duration: '2 Years',
      eligibility: 'F.Sc (Pre-Medical)',
      seats: 35,
      fee: '48,000/semester',
      icon: '🏥',
      color: 'from-green-500 to-emerald-500',
      description: 'Surgical assistance and operation theater management'
    },
    {
      id: 4,
      name: 'Pharmacy Technician',
      duration: '2 Years',
      eligibility: 'F.Sc (Pre-Medical)',
      seats: 45,
      fee: '42,000/semester',
      icon: '💊',
      color: 'from-orange-500 to-red-500',
      description: 'Pharmaceutical sciences and medication management'
    },
    {
      id: 5,
      name: 'Dispensing',
      duration: '1 Year',
      eligibility: 'Matric with Science',
      seats: 60,
      fee: '35,000/semester',
      icon: '⚕️',
      color: 'from-indigo-500 to-purple-500',
      description: 'Basic pharmacy and medication dispensing'
    },
    {
      id: 6,
      name: 'Community Health',
      duration: '2 Years',
      eligibility: 'F.Sc (Pre-Medical)',
      seats: 40,
      fee: '40,000/semester',
      icon: '🌍',
      color: 'from-teal-500 to-blue-500',
      description: 'Public health and community healthcare services'
    }
  ]

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-20 w-72 h-72 bg-yellow-500 rounded-full filter blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-pink-500 rounded-full filter blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl animate-pulse-slow"></div>
      </div>

      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 perspective">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 gradient-text animate-float">
            Our Courses
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Choose from our comprehensive range of paramedical courses designed to build your healthcare career
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div
              key={course.id}
              className="group perspective"
              onMouseEnter={() => setHoveredId(course.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className={`
                relative bg-gradient-to-br from-gray-900 to-gray-800 
                rounded-2xl overflow-hidden transition-all duration-500
                transform-gpu preserve-3d
                ${hoveredId === course.id ? 'scale-105 rotate-y-12 shadow-2xl' : 'scale-100 rotate-y-0'}
              `}
              style={{
                transformStyle: 'preserve-3d',
                transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
              }}>
                
                {/* Gradient Border Animation */}
                <div className={`
                  absolute inset-0 bg-gradient-to-r ${course.color} opacity-0 
                  group-hover:opacity-100 transition-opacity duration-500
                  animate-gradient
                `}></div>
                
                {/* Content Container */}
                <div className="relative p-6 backdrop-blur-sm bg-gray-900/90 m-[2px] rounded-2xl">
                  
                  {/* Icon with 3D Effect */}
                  <div className="relative mb-6 perspective">
                    <div className={`
                      w-20 h-20 rounded-2xl bg-gradient-to-br ${course.color} 
                      flex items-center justify-center text-4xl
                      transform-gpu transition-all duration-500
                      ${hoveredId === course.id ? 'rotate-12 scale-110' : 'rotate-0 scale-100'}
                      group-hover:animate-bounce-slow
                    `}>
                      {course.icon}
                    </div>
                    <div className={`
                      absolute -inset-2 bg-gradient-to-r ${course.color} 
                      rounded-3xl opacity-30 blur-xl
                      transition-opacity duration-500
                      ${hoveredId === course.id ? 'opacity-60' : 'opacity-30'}
                    `}></div>
                  </div>

                  {/* Course Info */}
                  <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-yellow-400 group-hover:to-pink-400 transition-all duration-300">
                    {course.name}
                  </h3>
                  
                  <p className="text-gray-400 mb-4 text-sm">
                    {course.description}
                  </p>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <div className="text-xs text-gray-400">Duration</div>
                      <div className="font-semibold text-white">{course.duration}</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center">
                      <div className="text-xs text-gray-400">Seats</div>
                      <div className="font-semibold text-white">{course.seats}</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-2 text-center col-span-2">
                      <div className="text-xs text-gray-400">Eligibility</div>
                      <div className="font-semibold text-white">{course.eligibility}</div>
                    </div>
                  </div>

                  {/* Fee and CTA */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-gray-400">Fee</span>
                      <div className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-400">
                        Rs. {course.fee}
                      </div>
                    </div>
                    
                    <Link
                      href={`/courses/${course.id}`}
                      className={`
                        relative px-4 py-2 rounded-lg overflow-hidden group/btn
                        bg-gradient-to-r ${course.color} text-white font-semibold
                        transform transition-all duration-300
                        hover:scale-105 hover:shadow-xl
                      `}
                    >
                      <span className="relative z-10">Apply Now</span>
                      <span className="absolute inset-0 bg-white opacity-0 group-hover/btn:opacity-20 transition-opacity duration-300"></span>
                      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"></span>
                    </Link>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-white/5 to-transparent rounded-tr-full"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Courses Button */}
        <div className="text-center mt-12 perspective">
          <Link
            href="/courses"
            className="relative inline-flex items-center space-x-2 px-8 py-4 bg-transparent border-2 border-white/30 rounded-full group overflow-hidden"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            <span className="relative z-10 text-white group-hover:text-gray-900 font-semibold transition-colors duration-300">
              View All Courses
            </span>
            <span className="relative z-10 group-hover:translate-x-2 transition-transform duration-300">→</span>
            <span className="absolute inset-0 border-2 border-transparent group-hover:border-white/30 rounded-full animate-ping-slow"></span>
          </Link>
        </div>

        {/* Course Features */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
          {[
            { icon: '🎓', label: 'Recognized Degrees' },
            { icon: '👨‍🏫', label: 'Expert Faculty' },
            { icon: '💼', label: 'Job Placement' },
            { icon: '🏥', label: 'Clinical Training' },
          ].map((item, index) => (
            <div key={index} className="text-center group perspective">
              <div className="relative">
                <div className="text-4xl mb-2 transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">
                  {item.icon}
                </div>
                <div className="text-sm text-white/80 group-hover:text-white transition-colors duration-300">
                  {item.label}
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500 opacity-0 group-hover:opacity-20 rounded-lg blur-xl transition-opacity duration-300"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .preserve-3d {
          transform-style: preserve-3d;
        }
        
        .rotate-y-12 {
          transform: perspective(1000px) rotateY(12deg) rotateX(5deg);
        }
        
        @keyframes ping-slow {
          75%, 100% {
            transform: scale(1.2);
            opacity: 0;
          }
        }
        
        .animate-ping-slow {
          animation: ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
      `}</style>
    </section>
  )
}