import { FaGraduationCap, FaMapMarkerAlt } from "react-icons/fa";

const UniversityGroup = ({ title, universities, color }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
    <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-50">
      <FaMapMarkerAlt className={`text-xl ${color}`} />
      <h3 className="text-xl font-bold text-gray-800">{title}</h3>
    </div>
    <ul className="space-y-3">
      {universities.map((uni, idx) => (
        <li key={idx} className="flex items-center gap-3 text-gray-700">
          <FaGraduationCap className="text-gray-400 shrink-0" />
          <span className="font-medium">{uni}</span>
        </li>
      ))}
    </ul>
  </div>
);

const Universities = () => {
  const regions = [
    {
      title: "المملكة العربية السعودية (الرياض وجدة)",
      color: "text-green-600",
      universities: [
        "جامعة الملك سعود",
        "جامعة الملك عبدالعزيز",
        "جامعة الإمام محمد بن سعود الإسلامية",
        "جامعة الأمير سلطان",
      ],
    },
    {
      title: "الإمارات العربية المتحدة",
      color: "text-red-500",
      universities: [
        "جامعة الإمارات العربية المتحدة",
        "جامعة خليفة",
        "جامعة الشارقة",
      ],
    },
    {
      title: "دولة الكويت",
      color: "text-blue-500",
      universities: ["جامعة الكويت", "جامعة الخليج للعلوم والتكنولوجيا"],
    },
    {
      title: "المملكة المتحدة (لندن)",
      color: "text-indigo-600",
      universities: [
        "University College London (UCL)",
        "King’s College London",
        "Imperial College London",
      ],
    },
  ];

  return (
    <section id="universities" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-blue-50 text-blue-600 font-bold text-sm mb-4">
            نطاق التدريس
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6">
            خبرة في تدريس مناهج جامعات معتمدة
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            امتلك خبرة واسعة في تدريس المناهج الدراسية لأعرق الجامعات في المنطقة
            والعالم
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {regions.map((region, idx) => (
            <UniversityGroup
              key={idx}
              title={region.title}
              universities={region.universities}
              color={region.color}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Universities;
