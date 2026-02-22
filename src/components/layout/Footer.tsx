import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { href: '/about', label: 'About Us' },
    { href: '/courses', label: 'Courses' },
    { href: '/faculty', label: 'Faculty' },
    { href: '/admissions', label: 'Admissions' },
    { href: '/contact', label: 'Contact' },
    { href: '/privacy', label: 'Privacy Policy' },
  ]

  const contactInfo = {
    address: 'Main Jhang Road, Chiniot',
    phone: '0308 4591993',
    email: 'info@ibnesina.edu.pk',
    hours: 'Mon-Fri: 9am - 5pm',
  }

  return (
    <footer className="relative mt-20">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-purple-900 to-pink-900 opacity-90"></div>
      <div className="absolute inset-0 backdrop-blur-sm"></div>
      
      <div className="relative container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* College Info */}
          <div className="perspective">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 card-3d">
              <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-400 mb-4">
                Ibne Sina
              </h3>
              <p className="text-gray-200 mb-4">
                Excellence in Paramedical Education since 2010. Shaping the future of healthcare in Chiniot.
              </p>
              <div className="flex space-x-4">
                {['fb', 'tw', 'ig', 'yt'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors duration-300"
                  >
                    <span className="text-white">{social}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="perspective">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 card-3d">
              <h4 className="text-xl font-bold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-gray-200 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-yellow-400 hover:to-pink-400 transition-all duration-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div className="perspective md:col-span-2">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 card-3d">
              <h4 className="text-xl font-bold text-white mb-4">Contact Us</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start space-x-3">
                  <span className="text-yellow-400 text-xl">📍</span>
                  <span className="text-gray-200">{contactInfo.address}</span>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-pink-400 text-xl">📞</span>
                  <span className="text-gray-200">{contactInfo.phone}</span>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-green-400 text-xl">✉️</span>
                  <span className="text-gray-200">{contactInfo.email}</span>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-400 text-xl">🕒</span>
                  <span className="text-gray-200">{contactInfo.hours}</span>
                </div>
              </div>
              
              {/* Map Placeholder */}
              <div className="mt-4 h-32 bg-gradient-to-r from-gray-700 to-gray-800 rounded-xl flex items-center justify-center">
                <span className="text-white/50">📍 College Location Map</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-center md:text-left">
              © {currentYear} Ibne Sina Paramedical College Chiniot. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm mt-2 md:mt-0">
              Developed by Hafiz Syed Sajid Hussain
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}