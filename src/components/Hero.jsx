import teacherImg from "../assets/imgs/Hero.webp";
import {
  FaWhatsapp,
  FaUniversity,
  FaChalkboardTeacher,
  FaCheckCircle,
} from "react-icons/fa";

const Hero = () => {
  const whatsappUrl =
    "https://wa.me/966502708817?text=السلام%20عليكم،%20أرغب%20في%20التواصل%20بخصوص%20الدروس";

  return (
    <section
      id="hero"
      className="relative w-full min-h-[90vh] bg-linear-to-br from-indigo-50 via-white to-blue-50 overflow-hidden flex items-center pt-15"
    >
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-4 md:px-8 py-12 md:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Text Content (Right Side in RTL) */}
          <div className="text-right space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-bold shadow-sm mb-4 border border-blue-200">
              <FaCheckCircle className="text-blue-600" />
              <span>مدرس خصوصي</span>
            </div>

            <h1 className="text-2xl font-black text-gray-900 leading-tight">
              مدرس خصوصي <br />
              <span className="text-transparent bg-clip-text bg-linear-to-l from-blue-600 to-indigo-600">
                موثوق ومعتمد
              </span>
            </h1>

            <h2 className="text-lg font-bold text-gray-700">
              خبرة عالية – شرح مبسط – نتائج مضمونة بإذن الله
            </h2>

            <div className="flex flex-col sm:flex-row flex-wrap gap-4 pt-4 whitespace-nowrap">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-green-500/40 transition-all duration-300 transform hover:-translate-y-1"
              >
                <FaWhatsapp className="text-2xl" />
                تواصل الآن عبر واتساب
              </a>
              <a
                href="#services"
                className="flex items-center justify-center gap-3 bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 font-bold py-4 px-8 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
              >
                تصفح المواد
              </a>
            </div>

            <div className="flex items-center gap-6 pt-8 text-gray-500 text-sm font-semibold">
              <div className="flex items-center gap-2">
                <FaUniversity className="text-blue-500 text-lg" />
                <span>جامعات سعودية وعالمية</span>
              </div>
              <div className="flex items-center gap-2">
                <FaChalkboardTeacher className="text-indigo-500 text-lg" />
                <span>تدريس حضوري وعن بعد</span>
              </div>
            </div>
          </div>

          {/* Image Content (Left Side in RTL) */}
          <div className="relative">
            {/* Abstract Shapes behind image */}
            <div className="absolute h-[400px] inset-0 bg-linear-to-tr from-blue-600 to-indigo-600 rounded-[3rem] rotate-3 opacity-10 scale-105"></div>
            <img
              src={teacherImg}
              alt="مدرس خصوصي"
              loading="lazy"
              className="relative w-full max-w-lg mx-auto rounded-[2.5rem] shadow-2xl object-cover border-4 border-white z-10 transform hover:scale-[1.02] transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
