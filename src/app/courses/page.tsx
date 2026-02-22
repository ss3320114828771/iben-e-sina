'use client'

import { useState } from 'react'
import Link from 'next/link'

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
  category: string
  semester: number
  practical: boolean
}

export default function CoursesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState<string>('')

  const courses: Course[] = [
    {
      id: 1,
      name: 'Medical Lab Technology',
      duration: '2 Years',
      eligibility: 'F.Sc (Pre-Medical) with 50% marks',
      seats: 50,
      fee: '45,000/semester',
      icon: '🔬',
      color: 'from-blue-500 to-cyan-500',
      description: 'Comprehensive training in clinical laboratory procedures, diagnostic testing, and quality control.',
      category: 'allied',
      semester: 4,
      practical: true
    },
    {
      id: 2,
      name: 'Radiology & Imaging',
      duration: '2 Years',
      eligibility: 'F.Sc (Pre-Medical) with 50% marks',
      seats: 40,
      fee: '50,000/semester',
      icon: '📡',
      color: 'from-purple-500 to-pink-500',
      description: 'Specialized education in X-ray, ultrasound, MRI, and CT scan imaging techniques.',
      category: 'imaging',
      semester: 4,
      practical: true
    },
    {
      id: 3,
      name: 'Operation Theater Tech',
      duration: '2 Years',
      eligibility: 'F.Sc (Pre-Medical) with 50% marks',
      seats: 35,
      fee: '48,000/semester',
      icon: '🏥',
      color: 'from-green-500 to-emerald-500',
      description: 'Surgical assistance, sterilization techniques, and operation theater management.',
      category: 'surgical',
      semester: 4,
      practical: true
    },
    {
      id: 4,
      name: 'Pharmacy Technician',
      duration: '2 Years',
      eligibility: 'F.Sc (Pre-Medical) with 45% marks',
      seats: 45,
      fee: '42,000/semester',
      icon: '💊',
      color: 'from-orange-500 to-red-500',
      description: 'Pharmaceutical sciences, medication management, and pharmacy operations.',
      category: 'pharmacy',
      semester: 4,
      practical: true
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
      description: 'Basic pharmacy practices, medication dispensing, and patient counseling.',
      category: 'pharmacy',
      semester: 2,
      practical: true
    },
    {
      id: 6,
      name: 'Community Health',
      duration: '2 Years',
      eligibility: 'F.Sc (Pre-Medical) with 45% marks',
      seats: 40,
      fee: '40,000/semester',
      icon: '🌍',
      color: 'from-teal-500 to-blue-500',
      description: 'Public health, community healthcare services, and preventive medicine.',
      category: 'public',
      semester: 4,
      practical: false
    },
    {
      id: 7,
      name: 'Dental Hygiene',
      duration: '2 Years',
      eligibility: 'F.Sc (Pre-Medical) with 45% marks',
      seats: 30,
      fee: '46,000/semester',
      icon: '🦷',
      color: 'from-pink-500 to-rose-500',
      description: 'Dental care, oral hygiene procedures, and preventive dentistry.',
      category: 'dental',
      semester: 4,
      practical: true
    },
    {
      id: 8,
      name: 'Ophthalmic Technology',
      duration: '2 Years',
      eligibility: 'F.Sc (Pre-Medical) with 50% marks',
      seats: 25,
      fee: '47,000/semester',
      icon: '👁️',
      color: 'from-cyan-500 to-blue-500',
      description: 'Eye care, vision testing, and ophthalmic equipment operation.',
      category: 'allied',
      semester: 4,
      practical: true
    },
    {
      id: 9,
      name: 'Physiotherapy',
      duration: '3 Years',
      eligibility: 'F.Sc (Pre-Medical) with 55% marks',
      seats: 35,
      fee: '52,000/semester',
      icon: '🦵',
      color: 'from-yellow-500 to-orange-500',
      description: 'Physical therapy, rehabilitation exercises, and patient mobility training.',
      category: 'therapy',
      semester: 6,
      practical: true
    }
  ]

  const categories = [
    { id: 'all', name: 'All Courses', count: courses.length },
    { id: 'allied', name: 'Allied Health', count: courses.filter(c => c.category === 'allied').length },
    { id: 'imaging', name: 'Imaging', count: courses.filter(c => c.category === 'imaging').length },
    { id: 'surgical', name: 'Surgical', count: courses.filter(c => c.category === 'surgical').length },
    { id: 'pharmacy', name: 'Pharmacy', count: courses.filter(c => c.category === 'pharmacy').length },
    { id: 'public', name: 'Public Health', count: courses.filter(c => c.category === 'public').length },
    { id: 'dental', name: 'Dental', count: courses.filter(c => c.category === 'dental').length },
    { id: 'therapy', name: 'Therapy', count: courses.filter(c => c.category === 'therapy').length }
  ]

  const filteredCourses = courses.filter(course => {
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600 via-blue-600 to-purple-600"></div>
        <div className="absolute inset-0 bg-black opacity-40"></div>
        
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Our Courses
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Choose from our comprehensive range of paramedical programs
          </p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 px-4">
        <div className="container mx-auto">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search Bar */}
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search courses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              
              {/* Category Filter */}
              <div className="md:w-64">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                >
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name} ({cat.count})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="py-4 px-4">
        <div className="container mx-auto">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}
              >
                {cat.name} ({cat.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Results Count */}
      <section className="py-4 px-4">
        <div className="container mx-auto">
          <p className="text-gray-400">
            Showing {filteredCourses.length} {filteredCourses.length === 1 ? 'course' : 'courses'}
          </p>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-8 px-4">
        <div className="container mx-auto">
          {filteredCourses.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-white mb-2">No Courses Found</h3>
              <p className="text-gray-400">Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <div key={course.id} className="group perspective">
                  <div className="relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 hover:scale-105 transition-all duration-300">
                    {/* Gradient Border */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${course.color} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                    
                    {/* Content */}
                    <div className="relative">
                      {/* Icon */}
                      <div className={`w-16 h-16 bg-gradient-to-br ${course.color} rounded-xl flex items-center justify-center text-3xl mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                        {course.icon}
                      </div>

                      {/* Title */}
                      <h3 className={`text-2xl font-bold mb-2 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r ${course.color} transition-all duration-300`}>
                        {course.name}
                      </h3>

                      {/* Description */}
                      <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                        {course.description}
                      </p>

                      {/* Details Grid */}
                      <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="bg-gray-900/50 rounded-lg p-2">
                          <p className="text-xs text-gray-500">Duration</p>
                          <p className="text-sm font-semibold text-white">{course.duration}</p>
                        </div>
                        <div className="bg-gray-900/50 rounded-lg p-2">
                          <p className="text-xs text-gray-500">Semesters</p>
                          <p className="text-sm font-semibold text-white">{course.semester}</p>
                        </div>
                        <div className="bg-gray-900/50 rounded-lg p-2">
                          <p className="text-xs text-gray-500">Seats</p>
                          <p className="text-sm font-semibold text-white">{course.seats}</p>
                        </div>
                        <div className="bg-gray-900/50 rounded-lg p-2">
                          <p className="text-xs text-gray-500">Practical</p>
                          <p className="text-sm font-semibold text-white">{course.practical ? 'Yes' : 'No'}</p>
                        </div>
                      </div>

                      {/* Eligibility */}
                      <div className="bg-gray-900/50 rounded-lg p-3 mb-4">
                        <p className="text-xs text-gray-500 mb-1">Eligibility</p>
                        <p className="text-sm text-white">{course.eligibility}</p>
                      </div>

                      {/* Fee and CTA */}
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-gray-500">Fee</p>
                          <p className={`text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${course.color}`}>
                            Rs. {course.fee}
                          </p>
                        </div>
                        
                        <Link
                          href={`/admissions`}
                          className={`px-4 py-2 bg-gradient-to-r ${course.color} text-white text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity`}
                        >
                          Apply Now
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-center">
              <div className="text-5xl mb-4">🎓</div>
              <h3 className="text-2xl font-bold text-white mb-2">Experienced Faculty</h3>
              <p className="text-white/90">Learn from qualified professionals with years of industry experience</p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-8 text-center">
              <div className="text-5xl mb-4">🏥</div>
              <h3 className="text-2xl font-bold text-white mb-2">Modern Labs</h3>
              <p className="text-white/90">State-of-the-art laboratories with latest equipment and technology</p>
            </div>
            
            <div className="bg-gradient-to-br from-pink-600 to-red-600 rounded-2xl p-8 text-center">
              <div className="text-5xl mb-4">💼</div>
              <h3 className="text-2xl font-bold text-white mb-2">Job Placement</h3>
              <p className="text-white/90">95% placement record in top hospitals and diagnostic centers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Guide */}
      <section className="py-16 px-4 bg-gray-900/50">
        <div className="container mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Follow our simple admission process and begin your career in healthcare
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-3">1</div>
                <h4 className="font-semibold text-white mb-2">Submit Form</h4>
                <p className="text-gray-400 text-sm">Fill out the online admission form</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-3">2</div>
                <h4 className="font-semibold text-white mb-2">Upload Documents</h4>
                <p className="text-gray-400 text-sm">Submit required educational documents</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-3">3</div>
                <h4 className="font-semibold text-white mb-2">Pay Fee</h4>
                <p className="text-gray-400 text-sm">Complete admission by paying fee</p>
              </div>
            </div>
            
            <Link
              href="/admissions"
              className="inline-block px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-lg hover:opacity-90 transform hover:scale-105 transition-all duration-300"
            >
              Apply for Admission
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}