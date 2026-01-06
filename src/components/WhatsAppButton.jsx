import { FaWhatsapp } from "react-icons/fa";

const WhatsAppButton = () => {
  const phoneNumber = "966502708817";
  const text = "السلام%20عليكم،%20أرغب%20في%20التواصل%20بخصوص%20الدروس";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${text}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 bg-green-500 rounded-full shadow-lg hover:bg-green-600 transition-transform duration-300 hover:scale-110 animate-bounce-slow group"
      aria-label="تواصل عبر واتساب"
    >
      <div className="absolute inset-0 rounded-full bg-green-500 opacity-75 animate-ping"></div>
      <FaWhatsapp className="text-white text-4xl relative z-10" />
      <span className="absolute right-full mr-4 bg-white text-gray-800 text-sm font-bold px-3 py-1 rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
        تواصل معنا
      </span>
    </a>
  );
};

export default WhatsAppButton;
