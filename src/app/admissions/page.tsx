'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function AdmissionsPage() {
  const [activeTab, setActiveTab] = useState('requirements')

  const programs = [
    {
      name: 'Medical Lab Technology',
      duration: '2 Years',
      seats: 50,
      eligibility: 'F.Sc (Pre-Medical) with 50% marks',
      fee: '45,000/semester'
    },
    {
      name: 'Radiology & Imaging',
      duration: '2 Years',
      seats: 40,
      eligibility: 'F.Sc (Pre-Medical) with 50% marks',
      fee: '50,000/semester'
    },
    {
      name: 'Operation Theater Tech',
      duration: '2 Years',
      seats: 35,
      eligibility: 'F.Sc (Pre-Medical) with 50% marks',
      fee: '48,000/semester'
    },
    {
      name: 'Pharmacy Technician',
      duration: '2 Years',
      seats: 45,
      eligibility: 'F.Sc (Pre-Medical) with 45% marks',
      fee: '42,000/semester'
    },
    {
      name: 'Dispensing',
      duration: '1 Year',
      seats: 60,
      eligibility: 'Matric with Science',
      fee: '35,000/semester'
    },
    {
      name: 'Community Health',
      duration: '2 Years',
      seats: 40,
      eligibility: 'F.Sc (Pre-Medical) with 45% marks',
      fee: '40,000/semester'
    }
  ]

  const requirements = [
    {
      title: 'Educational Documents',
      items: [
        'Matric Certificate (Original + 2 Copies)',
        'F.Sc Certificate (Original + 2 Copies)',
        'DMC of all years',
        'Character Certificate from last institution'
      ]
    },
    {
      title: 'Personal Documents',
      items: [
        'CNIC/B-Form (Original + 2 Copies)',
        'Passport size photographs (6 copies)',
        'Domicile Certificate',
        'Father/Guardian CNIC copy'
      ]
    },
    {
      title: 'Additional Requirements',
      items: [
        'Medical Fitness Certificate',
        'Police Verification Certificate',
        'Bank Challan of Admission Fee',
        '2 Stamped envelopes'
      ]
    }
  ]

  const dates = [
    { event: 'Admission Open', date: '15 July 2024' },
    { event: 'Last Date to Apply', date: '15 August 2024' },
    { event: 'Entry Test', date: '20 August 2024' },
    { event: 'Interview', date: '25 August 2024' },
    { event: 'Merit List', date: '30 August 2024' },
    { event: 'Classes Start', date: '15 September 2024' }
  ]

  const feeStructure = [
    { head: 'Admission Fee', amount: '10,000' },
    { head: 'Tuition Fee (Per Semester)', amount: '25,000 - 35,000' },
    { head: 'Laboratory Fee', amount: '5,000' },
    { head: 'Library Fee', amount: '2,000' },
    { head: 'Sports Fee', amount: '1,000' },
    { head: 'Examination Fee', amount: '3,000' }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600 via-blue-600 to-purple-600"></div>
        <div className="absolute inset-0 bg-black opacity-50"></div>
        
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Admissions 2024
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Begin your journey in healthcare education
          </p>
        </div>
      </section>

      {/* Quick Info Bar */}
      <div className="bg-gradient-to-r from-yellow-500 to-pink-500 py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-8 text-white">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">📅</span>
              <span>Last Date: 15 August 2024</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🎯</span>
              <span>Total Seats: 270</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-2xl">📞</span>
              <span>0308 4591993</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {['requirements', 'programs', 'dates', 'fee', 'apply'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-yellow-500 to-pink-500 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Requirements Tab */}
          {activeTab === 'requirements' && (
            <div className="animate-fadeIn">
              <h2 className="text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                Admission Requirements
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                {requirements.map((section, index) => (
                  <div key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6">
                    <h3 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-gray-700">
                      {section.title}
                    </h3>
                    <ul className="space-y-3">
                      {section.items.map((item, i) => (
                        <li key={i} className="flex items-start space-x-2">
                          <span className="text-green-500 mt-1">✓</span>
                          <span className="text-gray-300">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Programs Tab */}
          {activeTab === 'programs' && (
            <div className="animate-fadeIn">
              <h2 className="text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                Available Programs
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {programs.map((program, index) => (
                  <div key={index} className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 hover:scale-105 transition-all duration-300">
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-yellow-400 group-hover:to-pink-500">
                      {program.name}
                    </h3>
                    <div className="space-y-2 text-gray-400">
                      <p>⏳ Duration: {program.duration}</p>
                      <p>🎯 Seats: {program.seats}</p>
                      <p>📚 Eligibility: {program.eligibility}</p>
                      <p>💰 Fee: Rs. {program.fee}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Dates Tab */}
          {activeTab === 'dates' && (
            <div className="animate-fadeIn">
              <h2 className="text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                Important Dates
              </h2>
              <div className="max-w-3xl mx-auto">
                {dates.map((item, index) => (
                  <div key={index} className="flex items-center mb-4 last:mb-0">
                    <div className="w-4 h-4 bg-gradient-to-r from-yellow-500 to-pink-500 rounded-full mr-4"></div>
                    <div className="flex-1 bg-gray-800/50 backdrop-blur-sm rounded-lg p-4">
                      <div className="flex justify-between items-center">
                        <span className="text-white font-semibold">{item.event}</span>
                        <span className="text-yellow-500 font-bold">{item.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Fee Tab */}
          {activeTab === 'fee' && (
            <div className="animate-fadeIn">
              <h2 className="text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                Fee Structure
              </h2>
              <div className="max-w-2xl mx-auto bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8">
                {feeStructure.map((item, index) => (
                  <div key={index} className="flex justify-between py-3 border-b border-gray-700 last:border-0">
                    <span className="text-gray-300">{item.head}</span>
                    <span className="text-white font-semibold">Rs. {item.amount}</span>
                  </div>
                ))}
                <div className="mt-6 p-4 bg-gradient-to-r from-yellow-500/20 to-pink-500/20 rounded-lg">
                  <p className="text-center text-gray-300">
                    *Hostel and transport facilities available on additional charges
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Apply Tab */}
          {activeTab === 'apply' && (
            <div className="animate-fadeIn">
              <h2 className="text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                How to Apply
              </h2>
              <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-yellow-500 to-pink-500 rounded-full flex items-center justify-center text-3xl font-bold text-white mx-auto mb-4">
                    1
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Download Form</h3>
                  <p className="text-gray-400">Download admission form from our website or get it from college</p>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-yellow-500 to-pink-500 rounded-full flex items-center justify-center text-3xl font-bold text-white mx-auto mb-4">
                    2
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Submit Documents</h3>
                  <p className="text-gray-400">Submit filled form with required documents at college office</p>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-yellow-500 to-pink-500 rounded-full flex items-center justify-center text-3xl font-bold text-white mx-auto mb-4">
                    3
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Pay Fee</h3>
                  <p className="text-gray-400">Pay admission fee and appear for entry test/interview</p>
                </div>
              </div>

              <div className="text-center mt-12">
                <Link
                  href="/contact"
                  className="inline-block px-8 py-4 bg-gradient-to-r from-yellow-500 to-pink-500 text-white font-bold rounded-lg hover:opacity-90 transition-opacity"
                >
                  Contact Admission Office
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 bg-gray-900/50">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-8">Need Help?</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Our admission counselors are here to help you with any questions
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="text-center">
              <div className="text-3xl mb-2">📞</div>
              <div className="text-white font-bold">0308 4591993</div>
              <div className="text-gray-400">Hafiz Syed Sajid Hussain</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">✉️</div>
              <div className="text-white font-bold">admissions@ibnesina.edu.pk</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">📍</div>
              <div className="text-white font-bold">Main Jhang Road, Chiniot</div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  )
}