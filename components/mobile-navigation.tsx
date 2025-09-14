"use client"

import { useState } from "react"
import { Menu, X, Phone, Mail } from "lucide-react"
import Link from "next/link"

interface MobileNavigationProps {
  currentPage?: string
}

export function MobileNavigation({ currentPage }: MobileNavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navigationItems = [
    { href: "/", label: "Home", icon: "🏠" },
    { href: "/services", label: "Services", icon: "⚙️" },
    { href: "/pricing", label: "Pricing", icon: "💰" },
    { href: "/about", label: "About Us", icon: "👥" },
    { href: "/chatbot", label: "Chatbot", icon: "🤖" },
    { href: "/contact", label: "Contact", icon: "📞" },
  ]

  const closeMenu = () => setIsMenuOpen(false)
  const openMenu = () => setIsMenuOpen(true)

  return (
    <>
      {/* Mobile Menu Toggle Button - ONLY visible on mobile */}
      <div className="block md:hidden">
        <button
          onClick={openMenu}
          style={{
            padding: '10px',
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            cursor: 'pointer',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
          }}
          aria-label="Open mobile menu"
        >
          <Menu size={22} color="#374151" />
        </button>
      </div>

      {/* Full-Screen Mobile Menu Overlay - ONLY visible on mobile when open */}
      {isMenuOpen && (
        <div
          className="block md:hidden"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: '#ffffff',
            zIndex: 999999,
            overflow: 'auto'
          }}
        >
          {/* Menu Content Container */}
          <div style={{ 
            padding: '20px',
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column'
          }}>
            
            {/* Top Header with Logo and Close */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '30px',
              paddingBottom: '15px',
              borderBottom: '1px solid #e5e7eb'
            }}>
              <Link href="/" onClick={closeMenu}>
                <img 
                  src="/image-removebg-preview.png" 
                  alt="CallMint.tech"
                  style={{ height: '35px', width: 'auto' }}
                />
              </Link>
              <button
                onClick={closeMenu}
                style={{
                  padding: '8px',
                  backgroundColor: '#f3f4f6',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
                aria-label="Close menu"
              >
                <X size={20} color="#374151" />
              </button>
            </div>

            {/* Navigation Menu */}
            <div style={{ flex: 1, marginBottom: '30px' }}>
              {navigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={false}
                  onClick={closeMenu}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '15px 18px',
                    marginBottom: '6px',
                    borderRadius: '10px',
                    textDecoration: 'none',
                    fontSize: '17px',
                    fontWeight: '500',
                    color: currentPage === item.href ? '#065f46' : '#374151',
                    backgroundColor: currentPage === item.href ? '#ecfdf5' : 'transparent',
                    border: currentPage === item.href ? '1px solid #34d399' : '1px solid transparent'
                  }}
                >
                  <span style={{ marginRight: '12px', fontSize: '16px' }}>{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Action Buttons */}
            <div style={{ marginBottom: '30px' }}>
              <Link href="/login" prefetch={false} onClick={closeMenu} style={{ textDecoration: 'none', display: 'block', marginBottom: '12px' }}>
                <div style={{
                  width: '100%',
                  padding: '15px',
                  textAlign: 'center',
                  border: '2px solid #10b981',
                  borderRadius: '10px',
                  backgroundColor: 'transparent',
                  color: '#059669',
                  fontSize: '16px',
                  fontWeight: '600'
                }}>
                  Login
                </div>
              </Link>
              
              <Link href="/pricing" prefetch={false} onClick={closeMenu} style={{ textDecoration: 'none', display: 'block' }}>
                <div style={{
                  width: '100%',
                  padding: '15px',
                  textAlign: 'center',
                  backgroundColor: '#10b981',
                  borderRadius: '10px',
                  color: '#ffffff',
                  fontSize: '16px',
                  fontWeight: '600',
                  boxShadow: '0 4px 10px rgba(16, 185, 129, 0.3)'
                }}>
                  Try Now
                </div>
              </Link>
            </div>

            {/* Contact Information */}
            <div style={{
              paddingTop: '20px',
              borderTop: '1px solid #e5e7eb'
            }}>
              <div style={{ 
                fontSize: '16px', 
                fontWeight: '600', 
                color: '#374151',
                marginBottom: '15px' 
              }}>
                Get in Touch
              </div>
              
              <div style={{ color: '#6b7280' }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  marginBottom: '10px',
                  fontSize: '14px'
                }}>
                  <Phone size={16} style={{ color: '#10b981', marginRight: '10px' }} />
                  +1 (820) 280-8433
                </div>
                
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center',
                  fontSize: '14px'
                }}>
                  <Mail size={16} style={{ color: '#10b981', marginRight: '10px' }} />
                  info@callmint.tech
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  )
}
