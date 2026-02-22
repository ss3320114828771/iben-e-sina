'use client'

import Link from 'next/link'
import Hero from '@/components/home/Hero'
import Features from '@/components/home/Features'
import Courses from '@/components/home/Courses'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Features />
      <Courses />
      
      {/* Testimonials Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 gradient-text">
            Student Testimonials
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="group perspective">
                <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 card-3d">
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-2xl"></div>
                  <div className="relative z-10">
                    <div className="text-6xl mb-4 text-yellow-400">"</div>
                    <p className="text-gray-300 mb-6">
                      Excellent education and training facilities. The faculty is very supportive and experienced.
                    </p>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full"></div>
                      <div>
                        <h4 className="font-bold text-white">Student Name</h4>
                        <p className="text-sm text-gray-400">Batch 2023</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-500 animate-gradient"></div>
            <div className="absolute inset-0 bg-black opacity-50"></div>
            
            <div className="relative z-10 py-16 px-8 text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Ready to Start Your Healthcare Career?
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Join Ibne Sina Paramedical College and become a skilled healthcare professional
              </p>
              <Link
                href="/admissions"
                className="inline-block px-8 py-4 bg-white text-gray-900 font-bold rounded-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 hover:rotate-1"
              >
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}