import React from "react";
import { FaGraduationCap, FaWhatsapp, FaArrowLeft } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { label: "الرئيسية", href: "#hero" },
    { label: "لماذا انا", href: "#trust" },
    { label: "التخصصات", href: "#services" },
    { label: "الجامعات", href: "#universities" },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300 py-16 border-t border-gray-800">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          {/* Brand & Description */}
          <div className="space-y-6">
            <a
              href="#hero"
              className="flex items-center gap-2 text-3xl font-black text-white hover:text-blue-500 transition-colors"
            >
              <FaGraduationCap className="text-blue-600 text-4xl" />
              <span>مدرس خصوصي</span>
            </a>
            <p className="text-gray-400 leading-relaxed text-sm max-w-sm">
              شريكك الأكاديمي الموثوق لتحقيق التفوق في التخصصات الهندسية
              والبرمجة. اقدم شروحات مبسطة ومتابعة مستمرة لطلاب الجامعات السعودية
              والعالمية.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:pr-12">
            <h3 className="text-white text-lg font-bold mb-6 relative inline-block">
              روابط سريعة
              <span className="absolute bottom-0 right-0 w-1/2 h-0.5 bg-blue-600 rounded-full"></span>
            </h3>
            <ul className="space-y-4">
              {navLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="hover:text-blue-500 hover:translate-x-[-5px] transition-all flex items-center gap-2 group"
                  >
                    <FaArrowLeft className="text-blue-600 text-xs opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6 relative inline-block">
              تواصل معي
              <span className="absolute bottom-0 right-0 w-1/2 h-0.5 bg-blue-600 rounded-full"></span>
            </h3>
            <div className="space-y-4">
              <a
                href="https://wa.me/966502708817?text=السلام%20عليكم،%20أرغب%20في%20التواصل%20بخصوص%20الدروس"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group bg-gray-800/50 p-4 rounded-2xl hover:bg-gray-800 transition-all border border-gray-700/50 hover:border-gray-600"
              >
                <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center group-hover:bg-green-500/20 transition-colors shrink-0">
                  <FaWhatsapp className="text-green-500 text-2xl" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">
                    تواصل مباشر عبر واتساب
                  </p>
                  <p className="text-white font-bold text-lg dir-ltr text-left font-mono tracking-wider">
                    +966 50 270 8817
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>
            &copy; {currentYear} مدرس خصوصي للخدمات التعليمية. جميع الحقوق
            محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
