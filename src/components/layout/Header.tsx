'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/courses', label: 'Courses' },
    { href: '/faculty', label: 'Faculty' },
    { href: '/admissions', label: 'Admissions' },
    { href: '/contact', label: 'Contact' },
    { href: '/login', label: 'Login', isAuth: true },
  ]

  return (
    <header className={`fixed w-full z-50 transition-all duration-500 ${
      scrolled ? 'py-2 bg-gray-900/95 backdrop-blur-md' : 'py-4 bg-transparent'
    }`}>
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="relative group perspective">
            <div className="relative flex items-center space-x-2 preserve-3d">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 via-red-500 to-pink-500 rounded-lg animate-spin-slow group-hover:animate-bounce-slow transition-all duration-500"></div>
              <div className="relative">
                <h1 className="text-2xl font-bold">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">
                    Ibne Sina
                  </span>
                  <br />
                  <span className="text-sm text-white/80">Paramedical College</span>
                </h1>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative group px-4 py-2"
              >
                <span className="relative z-10 text-white font-medium group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-yellow-400 group-hover:to-pink-400 transition-all duration-300">
                  {link.label}
                </span>
                <span className="absolute inset-0 bg-white/10 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300"></span>
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-yellow-400 to-pink-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative w-12 h-12 focus:outline-none group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500 rounded-lg animate-pulse"></div>
            <div className="absolute inset-1 bg-gray-900 rounded-lg"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center space-y-1.5">
              <span className={`block w-6 h-0.5 bg-white transform transition-all duration-300 ${
                isOpen ? 'rotate-45 translate-y-2' : ''
              }`}></span>
              <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                isOpen ? 'opacity-0' : ''
              }`}></span>
              <span className={`block w-6 h-0.5 bg-white transform transition-all duration-300 ${
                isOpen ? '-rotate-45 -translate-y-2' : ''
              }`}></span>
            </div>
          </button>
        </nav>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-500 overflow-hidden ${
          isOpen ? 'max-h-96 mt-4' : 'max-h-0'
        }`}>
          <div className="bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 rounded-2xl p-4 border-2 border-white/20">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block relative group mb-2 last:mb-0"
              >
                <div className="relative p-3 rounded-xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative z-10 text-white font-medium group-hover:text-gray-900 transition-colors duration-300">
                    {link.label}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}