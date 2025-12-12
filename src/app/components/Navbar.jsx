// components/Navbar.js
import Link from 'next/link';

// You can use the 'use client' directive if you need interactive features
// like a mobile menu toggle that uses state (useState). 
// For a simple static navbar, it's not strictly necessary.

export default function Navbar() {
  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="bg-blue-600 p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo or Site Title */}
        <Link href="/" className="text-white text-2xl font-bold hover:text-blue-200 transition-colors">
          MySite
        </Link>
        
        {/* Navigation Links */}
        <div className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="text-white text-lg hover:text-blue-200 transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}