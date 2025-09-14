"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Users,
  Target,
  Eye,
  ArrowRight,
  Sparkles,
} from "lucide-react"
import Link from "next/link"
import { MobileNavigation } from "@/components/mobile-navigation"
import { LoginModal } from "@/components/login-modal"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 clean-grid opacity-10"></div>



      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md fixed top-0 w-full z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/">
                <img src="/image-removebg-preview.png" alt="CallMint.tech Logo" className="h-14 w-auto" />
              </Link>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-green-600 transition-colors">
                Home
              </Link>
              <Link href="/services" className="text-gray-700 hover:text-green-600 transition-colors">
                Services
              </Link>
              <Link href="/pricing" className="text-gray-700 hover:text-green-600 transition-colors">
                Pricing
              </Link>
              <Link href="/about" className="text-green-600 font-semibold">
                About Us
              </Link>
              <Link href="/chatbot" className="text-gray-700 hover:text-green-600 transition-colors">
                Chatbot
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-green-600 transition-colors">
                Contact
              </Link>
              <LoginModal>
                <Button variant="outline" className="text-gray-700 hover:text-green-600 border-gray-300 hover:border-green-600 transition-colors">
                  Login
                </Button>
              </LoginModal>
              <Link href="/pricing">
                <Button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
                  Try Now
                </Button>
              </Link>
            </div>
            <MobileNavigation currentPage="/about" />
          </div>
        </div>
      </nav>

      {/* Dividing Line */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mt-16"></div>

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="mb-6 sm:mb-8">
            <span className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 rounded-full text-xs sm:text-sm font-semibold bg-green-50 text-green-800 border border-green-200 mb-6">
              <Users className="w-3 h-3 sm:w-4 sm:h-4 mr-2 text-green-800" />
              Meet Our Team
            </span>
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-display font-black mb-4 sm:mb-6">
              <span className="text-green-800">Innovating</span>
              <span className="text-black"> the Future</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-black max-w-3xl mx-auto font-light px-4">
              We're a passionate team of <span className="text-green-800 font-bold">AI experts, engineers, and visionaries</span> dedicated to transforming how businesses communicate and operate.
            </p>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
              <Eye className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-6xl font-display font-bold mb-4 sm:mb-6 text-green-800">
              Our Vision
            </h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-base sm:text-lg text-black leading-relaxed text-center font-medium">
              To create a world where <span className="text-green-800 font-bold">intelligent automation</span> empowers every business to deliver exceptional customer experiences while reducing operational complexity and costs.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
              <Target className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl sm:text-4xl md:text-6xl font-display font-bold mb-4 sm:mb-6 text-green-800">
              Our Mission
            </h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <p className="text-base sm:text-lg text-black leading-relaxed text-center font-medium">
              We develop <span className="text-green-800 font-bold">cutting-edge AI solutions</span> that seamlessly integrate into existing business workflows, enabling organizations to scale efficiently while maintaining the human touch that customers value.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <span className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 rounded-full text-xs sm:text-sm font-semibold bg-green-50 text-green-800 border border-green-200 mb-6">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 mr-2 text-green-800" />
              Leadership Team
            </span>
            <h2 className="text-2xl sm:text-4xl md:text-6xl font-display font-bold mb-4 sm:mb-6">
              <span className="text-green-800">Meet Our</span>
              <span className="text-black"> Experts</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-black max-w-3xl mx-auto font-light px-4">
              Our diverse team brings decades of combined experience in{" "}
              <span className="text-green-800 font-bold">AI, technology, and business strategy</span>.
            </p>
          </div>

          {/* Team Cards Grid - 2 per row on desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Mohammed Ayaz - CEO */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white">
              <CardContent className="p-0">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src="/ceo.jpg" 
                    alt="Mohammed Ayaz - Founder & CEO" 
                    className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-lg font-display font-bold mb-1" style={{color: '#FFFFFF'}}>
                      Mohammed Ayaz
                    </h3>
                    <p className="text-sm font-semibold" style={{color: '#F0F0F0'}}>
                      Founder & CEO
                    </p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-gray-700 leading-relaxed">
                    10 years of leadership in{" "}
                    <span className="text-green-800 font-semibold">tech and business strategy</span>. Drives callmint.tech's vision to transform industries with{" "}
                    <span className="text-green-800 font-semibold">AI-powered solutions</span>.
                  </p>
                </div>
              </CardContent>
            </Card>



            {/* Ahmed Ur Rehman - CTO */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white">
              <CardContent className="p-0">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src="/cto and lead developer and engineer.jpg" 
                    alt="Ahmed Ur Rehman - Chief Technology Officer" 
                    className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-lg font-display font-bold mb-1" style={{color: '#FFFFFF'}}>
                      Ahmed Ur Rehman
                    </h3>
                    <p className="text-sm font-semibold" style={{color: '#F0F0F0'}}>
                      Chief Technology Officer
                    </p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-gray-700 leading-relaxed">
                    7+ years in{" "}
                    <span className="text-green-800 font-semibold">software engineering and AI development</span>. Builds{" "}
                    <span className="text-green-800 font-semibold">scalable, intelligent systems</span>{" "}
                    that deliver seamless experiences.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Abdul Azeez - Marketing & Sales Manager */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white">
              <CardContent className="p-0">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src="/azeez.jpg" 
                    alt="Abdul Azeez - Marketing & Sales Manager" 
                    className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-lg font-display font-bold mb-1" style={{color: '#FFFFFF'}}>
                      Abdul Azeez
                    </h3>
                    <p className="text-sm font-semibold" style={{color: '#F0F0F0'}}>
                      Marketing & Sales Manager
                    </p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-gray-700 leading-relaxed">
                    8+ years of expertise in{" "}
                    <span className="text-green-800 font-semibold">marketing strategy and sales optimization</span>. Drives{" "}
                    <span className="text-green-800 font-semibold">customer acquisition and revenue growth</span>{" "}
                    through data-driven campaigns.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Imran Rayeen - Business Development Manager */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white">
              <CardContent className="p-0">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src="/imran.jpg" 
                    alt="Imran Rayeen - Business Development Manager" 
                    className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-lg font-display font-bold mb-1" style={{color: '#FFFFFF'}}>
                      Imran Rayeen
                    </h3>
                    <p className="text-sm font-semibold" style={{color: '#F0F0F0'}}>
                      Business Development Manager
                    </p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-gray-700 leading-relaxed">
                    6+ years of experience in{" "}
                    <span className="text-green-800 font-semibold">strategic partnerships and business growth</span>. Identifies{" "}
                    <span className="text-green-800 font-semibold">market opportunities and builds relationships</span>{" "}
                    that drive sustainable expansion.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Richard Anthony Partridge - Senior Advisor */}
            <Card className="group overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white lg:col-span-2 lg:max-w-md lg:mx-auto">
              <CardContent className="p-0">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src="/richard.jpg" 
                    alt="Richard Anthony Partridge - Senior Advisor" 
                    className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-lg font-display font-bold mb-1" style={{color: '#FFFFFF'}}>
                      Richard Anthony Partridge
                    </h3>
                    <p className="text-sm font-semibold" style={{color: '#F0F0F0'}}>
                      Senior Advisor, Product & Global Expansion
                    </p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-gray-700 leading-relaxed">
                    9 years in{" "}
                    <span className="text-green-800 font-semibold">global product strategy and market expansion</span>. Ensures callmint.tech's solutions are{" "}
                    <span className="text-green-800 font-semibold">robust, scalable, and ready</span>{" "}
                    for worldwide challenges.
                  </p>
                </div>
              </CardContent>
            </Card>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-600 to-green-800">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-2xl sm:text-4xl md:text-6xl font-display font-bold mb-4 sm:mb-6 text-white">
            Ready to Transform Your Business?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-green-100 mb-8 max-w-2xl mx-auto font-medium">
            Join thousands of businesses already using our{" "}
            <span className="text-white font-bold">AI-powered call automation solutions</span>.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/pricing">
              <Button
                size="lg"
                className="bg-white text-green-800 hover:bg-gray-100 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                Get Started
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-green-800 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                Contact Us
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}