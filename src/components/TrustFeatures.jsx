import {
  FaCertificate,
  FaUserGraduate,
  FaLightbulb,
  FaWhatsapp,
} from "react-icons/fa";
import studentImg from "../assets/imgs/Student.webp";

const FeatureCard = ({ icon, title, description, color }) => (
  <div className="flex gap-5 p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
    <div
      className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0 text-white shadow-lg shadow-gray-200 group-hover:scale-110 transition-transform duration-300 ${color}`}
    >
      {icon}
    </div>
    <div>
      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
        {title}
      </h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);

const TrustFeatures = () => {
  const features = [
    {
      icon: <FaCertificate />,
      title: "مدرس معتمد",
      description:
        "مدرس خصوصي ذو كفاءة وموثوقية عالية، معتمد لتقديم شروحات أكاديمية دقيقة.",
      color: "bg-blue-600",
    },
    {
      icon: <FaUserGraduate />,
      title: "خلفية أكاديمية قوية",
      description:
        "خبرة عملية ونظرية واسعة تساعد الطلاب على ربط المعلومات وفهمها بعمق.",
      color: "bg-indigo-600",
    },
    {
      icon: <FaLightbulb />,
      title: "شرح مبسط وشامل",
      description:
        "أسلوب تدريس مرن يناسب جميع المستويات لضمان استيعاب أصعب المفاهيم.",
      color: "bg-yellow-500",
    },
    {
      icon: <FaWhatsapp />,
      title: "تواصل سريع ومباشر",
      description:
        "استجابة فورية للاستفسارات وتنسيق المواعيد عبر واتساب بكل سهولة.",
      color: "bg-green-500",
    },
  ];

  return (
    <section id="trust" className="py-20 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Content Side */}
          <div className="lg:w-1/2 order-2 lg:order-1">
            <div className="mb-10 text-center lg:text-right">
              <span className="inline-block px-4 py-1 rounded-full bg-blue-100 text-blue-700 font-bold text-sm mb-4">
                التميز الأكاديمي
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 leading-normal">
                لماذا يختارني الطالب <br />
                <span className="text-blue-600">لتحقيق أهدافه؟</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                لا اقدم مجرد دروس خصوصية، بل اقدم تجربة تعليمية متكاملة تضمن لك
                التفوق والفهم العميق للمادة العلمية بأسلوب حديث ومبتكر.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {features.map((feature, idx) => (
                <FeatureCard key={idx} {...feature} />
              ))}
            </div>
          </div>

          {/* Image Side */}
          <div className="lg:w-1/2 order-2 relative flex justify-center">
            {/* Blob Backgrounds */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-100/50 rounded-full blur-3xl -z-10"></div>

            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white group">
              <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent opacity-60 z-10"></div>
              <img
                src={studentImg}
                alt="طالب ناجح"
                className="w-full max-w-md object-cover transform group-hover:scale-105 transition-transform duration-700"
              />

              {/* Floating Statistics Card */}
              <div className="absolute bottom-6 right-6 z-20 bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-gray-100 max-w-[200px] animate-fade-in-up">
                <p className="text-3xl font-black text-blue-600 mb-1">+500</p>
                <p className="text-sm font-bold text-gray-700">
                  طالب حققوا التفوق
                </p>
              </div>
            </div>

            {/* Decorative Dots */}
            <div className="absolute -top-6 -right-6 text-blue-200 z-[-1]">
              <svg
                width="100"
                height="100"
                viewBox="0 0 100 100"
                fill="currentColor"
              >
                <pattern
                  id="dots"
                  x="0"
                  y="0"
                  width="20"
                  height="20"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="2" cy="2" r="2" />
                </pattern>
                <rect width="100" height="100" fill="url(#dots)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustFeatures;
