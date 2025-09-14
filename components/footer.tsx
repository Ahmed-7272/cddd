"use client"

import Link from "next/link"
import { Linkedin, Facebook, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative bg-white border-t border-gray-200 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 mt-12 sm:mt-20 z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 sm:gap-8">
          <div className="sm:col-span-2 md:col-span-1">
            <Link href="/" className="inline-flex items-center space-x-2 sm:space-x-3 mb-4 sm:mb-6 cursor-pointer hover:opacity-80 transition-opacity relative z-10">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center">
                <img src="/image-removebg-preview.png" alt="CallMint.tech Logo" className="w-16 h-12 sm:w-20 sm:h-14" />
              </div>
              <span className="text-lg sm:text-2xl font-display font-bold text-black">
                CallMint.tech
              </span>
            </Link>
            <p className="text-black font-light text-sm sm:text-base">
              Next-generation AI call automation built with n8n, VAPI, and advanced workflows by developer Ahmed for
              the future of business.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold text-black mb-4 sm:mb-6 text-sm sm:text-base">Product</h4>
            <ul className="space-y-2 sm:space-y-3 text-black text-sm sm:text-base">
              <li>
                <Link href="/services" className="inline-block hover:text-green-800 transition-colors cursor-pointer hover:underline relative z-10">
                  AI Services
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="inline-block hover:text-green-800 transition-colors cursor-pointer hover:underline relative z-10">
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link href="/chatbot" className="inline-block hover:text-green-800 transition-colors cursor-pointer hover:underline relative z-10">
                  AI Chatbot
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-black mb-4 sm:mb-6 text-sm sm:text-base">Company</h4>
            <ul className="space-y-2 sm:space-y-3 text-black text-sm sm:text-base">
              <li>
                <Link href="/about" className="inline-block hover:text-green-800 transition-colors cursor-pointer hover:underline relative z-10">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-block hover:text-green-800 transition-colors cursor-pointer hover:underline relative z-10">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-block hover:text-green-800 transition-colors cursor-pointer hover:underline relative z-10">
                  Support
                </Link>
              </li>
              <li>
                <Link href="/contact" className="inline-block hover:text-green-800 transition-colors cursor-pointer hover:underline relative z-10">
                  Enterprise
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-black mb-4 sm:mb-6 text-sm sm:text-base">Contact</h4>
            <ul className="space-y-2 sm:space-y-3 text-black text-sm sm:text-base">
              <li className="flex items-center space-x-2">
                <span className="text-green-800">📞</span>
                <a href="tel:+18202808433" className="hover:text-green-800 transition-colors cursor-pointer hover:underline relative z-10">
                  +1 (820) 2808 433
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-green-800">📧</span>
                <a href="mailto:info@callmint.tech" className="hover:text-green-800 transition-colors cursor-pointer hover:underline relative z-10">
                  info@callmint.tech
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-green-800">📍</span>
                <span>1111 B S Governors Ave STE, Dover DE</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-black mb-4 sm:mb-6 text-sm sm:text-base">Follow Us</h4>
            <ul className="space-y-2 sm:space-y-3 text-black text-sm sm:text-base">
              <li>
                <a 
                  href="https://www.linkedin.com/company/emiveris-tech-solutions-private-limited/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 hover:text-green-800 transition-colors cursor-pointer hover:underline relative z-10"
                >
                  <Linkedin className="w-4 h-4 text-green-800" />
                  <span>Company LinkedIn</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://www.facebook.com/share/16zwn7Hnf8/?mibextid=wwXIfr" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 hover:text-green-800 transition-colors cursor-pointer hover:underline relative z-10"
                >
                  <Facebook className="w-4 h-4 text-green-800" />
                  <span>Founder's Facebook</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://www.instagram.com/prince.ayaaz88?igsh=ajhmbTN2M2JueGVy&utm_source=qr" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 hover:text-green-800 transition-colors cursor-pointer hover:underline relative z-10"
                >
                  <Instagram className="w-4 h-4 text-green-800" />
                  <span>Founder's Instagram</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://www.linkedin.com/in/mohammed-ayaz-blr?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 hover:text-green-800 transition-colors cursor-pointer hover:underline relative z-10"
                >
                  <Linkedin className="w-4 h-4 text-green-800" />
                  <span>Founder's LinkedIn</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://www.linkedin.com/in/ahmed-ur-rehman-02325b361/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 hover:text-green-800 transition-colors cursor-pointer hover:underline relative z-10"
                >
                  <Linkedin className="w-4 h-4 text-green-800" />
                  <span>CTO's LinkedIn</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 sm:mt-12 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-xs sm:text-sm text-black">&copy; 2025 CallMint.tech. All rights reserved. Built with n8n, VAPI & advanced workflows by Ahmed.</p>
            <div className="flex items-center space-x-4">
              <a 
                href="https://www.linkedin.com/company/emiveris-tech-solutions-private-limited/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-green-800 hover:text-green-600 transition-colors"
                aria-label="Company LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="https://www.facebook.com/share/16zwn7Hnf8/?mibextid=wwXIfr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-green-800 hover:text-green-600 transition-colors"
                aria-label="Founder's Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="https://www.instagram.com/prince.ayaaz88?igsh=ajhmbTN2M2JueGVy&utm_source=qr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-green-800 hover:text-green-600 transition-colors"
                aria-label="Founder's Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://www.linkedin.com/in/mohammed-ayaz-blr?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-green-800 hover:text-green-600 transition-colors"
                aria-label="Founder's LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="https://www.linkedin.com/in/ahmed-ur-rehman-02325b361/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-green-800 hover:text-green-600 transition-colors"
                aria-label="CTO's LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
