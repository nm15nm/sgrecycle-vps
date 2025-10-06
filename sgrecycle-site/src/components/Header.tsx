'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'About Us', href: '/about' },
  { name: 'Solutions', href: '/solutions' },
  { name: 'Partners', href: '/partner' },
  { name: 'Case Studies', href: '/case-studies' },
  { name: 'Glossary', href: '/glossary' },
  { name: 'Blog', href: '/blog' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-neutral-gray/20 shadow-sm"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Logo
              variant="compact"
              size="medium"
              animated={true}
              priority={true}
              className="hover:scale-105 transition-transform duration-200"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map(item => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "font-semibold transition-colors duration-200 relative group",
                  isActive(item.href) 
                    ? "text-eco-green" 
                    : "text-deep-blue hover:text-eco-green"
                )}
              >
                {item.name}
                <span 
                  className={cn(
                    "absolute -bottom-1 left-0 h-0.5 bg-eco-green transition-all duration-200",
                    isActive(item.href) 
                      ? "w-full" 
                      : "w-0 group-hover:w-full"
                  )}
                ></span>
              </Link>
            ))}

            {/* CTA Button */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/get-quote"
                className={cn(
                  "px-6 py-2 rounded-full font-semibold transition-colors duration-200 shadow-md hover:shadow-lg",
                  isActive('/get-quote')
                    ? "bg-deep-blue text-white"
                    : "bg-eco-green text-white hover:bg-eco-green/90"
                )}
              >
                Get Quote
              </Link>
            </motion.div>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden relative w-6 h-6 focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="sr-only">Open main menu</span>
            <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <span
                className={cn(
                  'absolute h-0.5 w-6 bg-deep-blue transform transition duration-300 ease-in-out',
                  isMenuOpen ? 'rotate-45' : '-translate-y-1.5'
                )}
              />
              <span
                className={cn(
                  'absolute h-0.5 w-6 bg-deep-blue transform transition duration-300 ease-in-out',
                  isMenuOpen ? 'opacity-0' : ''
                )}
              />
              <span
                className={cn(
                  'absolute h-0.5 w-6 bg-deep-blue transform transition duration-300 ease-in-out',
                  isMenuOpen ? '-rotate-45' : 'translate-y-1.5'
                )}
              />
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden border-t border-neutral-gray/20"
            >
              <div className="py-4 space-y-4">
                {navigation.map(item => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "block font-semibold transition-colors duration-200",
                      isActive(item.href)
                        ? "text-eco-green"
                        : "text-deep-blue hover:text-eco-green"
                    )}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <Link
                  href="/get-quote"
                  className={cn(
                    "block px-6 py-3 rounded-full font-semibold text-center transition-colors duration-200",
                    isActive('/get-quote')
                      ? "bg-deep-blue text-white"
                      : "bg-eco-green text-white hover:bg-eco-green/90"
                  )}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Get Quote
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
