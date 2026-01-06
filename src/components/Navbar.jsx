import React, { useState, useEffect } from "react";
import { FaBars, FaTimes, FaGraduationCap } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { label: "الرئيسية", href: "#hero" },
    { label: "لماذا انا", href: "#trust" },
    { label: "التخصصات", href: "#services" },
    { label: "الجامعات", href: "#universities" },
    { label: "تواصل معي", href: "#contact" },
  ];

  // Handle Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white shadow-md py-4"
            : "bg-white/90 backdrop-blur-sm py-6"
        }`}
      >
        <div className="container mx-auto px-2 whitespace-nowrap flex items-center justify-between gap-8">
          {/* Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2 text-2xl font-black text-gray-900 hover:text-blue-600 transition-colors"
          >
            <FaGraduationCap className="text-blue-600 text-2xl" />
            <span>مدرس خصوصي</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center text-sm whitespace-nowrap gap-6 lg:gap-10">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className="font-bold text-gray-700 hover:text-blue-600 transition-colors relative group"
              >
                {link.label}
                <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <a
              href="https://wa.me/966502708817?text=السلام%20عليكم،%20أرغب%20في%20التواصل%20بخصوص%20الدروس"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl shadow hover:bg-blue-700 transition-colors hover:-translate-y-0.5"
            >
              احجز مدرسك
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-gray-800 focus:outline-none p-2"
            aria-label="Toggle Navigation"
          >
            {isOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div
          className={`fixed inset-0 z-40 transition-opacity duration-300 md:hidden ${
            isOpen ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
          onClick={() => setIsOpen(false)}
        ></div>

        {/* Mobile Menu Sidebar */}
        <div
          className={`fixed -top-5 right-0 h-full w-[280px] shadow-2xl z-50 transform transition-transform duration-300 ease-in-out md:hidden flex flex-col pt-24 px-6 ${
            isOpen ? "translate-x-6" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col gap-6 bg-white w-[256px] py-10 shadow-2xl">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className="font-bold px-4 text-gray-800 hover:text-blue-600 transition-colors border-b border-gray-100 pb-4"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/966502708817?text=السلام%20عليكم،%20أرغب%20في%20التواصل%20بخصوص%20الدروس"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 px-6 py-3 bg-blue-600 text-white text-center font-bold rounded-xl shadow hover:bg-blue-700 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              احجز مدرسك
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
