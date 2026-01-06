import React from "react";
import teacherImg2 from "../assets/imgs/Teacher2.webp";
import { FaWhatsapp, FaPhoneAlt, FaCheck, FaComments } from "react-icons/fa";

const Contact = () => {
  const whatsappUrl =
    "https://wa.me/966502708817?text=السلام%20عليكم،%20أرغب%20في%20التواصل%20بخصوص%20الدروس";

  return (
    <section id="contact" className="py-20 bg-white overflow-hidden relative">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-60"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-green-50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 opacity-60"></div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="bg-linear-to-br from-blue-900 to-indigo-900 rounded-3xl shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Content Side */}
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center text-white text-right">
              <div className="inline-flex items-center gap-2 self-start px-4 py-2 bg-white/10 rounded-full mb-6 backdrop-blur-sm border border-white/20">
                <FaComments className="text-yellow-400" />
                <span className="font-bold text-sm text-yellow-100">
                  استشارة مجانية
                </span>
              </div>

              <h2 className="text-2xl font-black mb-6 leading-tight">
                هل أنت مستعد للتميز الأكاديمي؟
              </h2>

              <p className="text-blue-100 mb-8 leading-relaxed">
                لا تتردد في التواصل معي للحصول على خطة دراسية مخصصة تناسب
                احتياجاتك وتضمن لك التفوق في موادك الجامعية. أنا هنا لمساعدتك
                خطوة بخطوة.
              </p>

              <div className="space-y-4 mb-10">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                    <FaCheck className="text-white text-xs" />
                  </div>
                  <span className="font-medium">رد سريع وفوري</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                    <FaCheck className="text-white text-xs" />
                  </div>
                  <span className="font-medium">خطط أسعار مرنة</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                    <FaCheck className="text-white text-xs" />
                  </div>
                  <span className="font-medium">جلسات أونلاين وحضوري</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 whitespace-nowrap">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-green-500/30"
                >
                  <FaWhatsapp className="text-2xl" />
                  <span className="text-xl">تواصل عبر واتساب</span>
                </a>
              </div>
            </div>

            {/* Image Side */}
            <div className="relative h-auto overflow-hidden">
              {/* Overlay gradient for better text readability if responsive overlap, though grid separates them. Used here for blending */}
              <div className="absolute inset-0 bg-blue-900/20 lg:bg-transparent z-10"></div>

              <img
                src={teacherImg2}
                alt="تواصل مع المدرس"
                className="w-full h-full object-cover object-top transform hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
