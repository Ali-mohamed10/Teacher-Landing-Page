import { useState, useEffect } from "react";
import {
  FaWhatsapp,
  FaCogs,
  FaGavel,
  FaCheck,
  FaEdit,
  FaTimes,
} from "react-icons/fa";
import { db } from "../Firebase/firebase.config";
import { doc, onSnapshot } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import ServicesEditor from "./admin/ServicesEditor";

const ServiceCard = ({
  title,
  subjects,
  points,
  icon,
  colorClass,
  btnColorClass,
  whatsappUrl,
  onEdit,
}) => {
  const { currentUser } = useAuth();

  return (
    <div
      className={`relative p-8 md:p-12 rounded-3xl shadow-xl bg-white border border-gray-100 overflow-hidden group hover:shadow-2xl transition-all duration-300 ${colorClass}`}
    >
      <div className="absolute top-0 left-0 w-32 h-32 bg-current opacity-5 rounded-br-full -translate-x-10 -translate-y-10 group-hover:scale-110 transition-transform duration-500"></div>

      {/* Header / Title */}
      <div className="flex items-center gap-4 mb-6 relative">
        <div
          className={`p-4 rounded-2xl text-white text-3xl shadow-lg ${btnColorClass}`}
        >
          {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          {title}
          {currentUser && (
            <button
              onClick={onEdit}
              className="text-gray-400 hover:text-blue-600 text-sm p-1 rounded-full hover:bg-gray-100 transition"
            >
              <FaEdit />
            </button>
          )}
        </h3>
      </div>

      {/* Subjects */}
      <div className="mb-6 relative">
        <h4 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
          التخصصات:
          {currentUser && (
            <button
              onClick={onEdit}
              className="text-gray-400 hover:text-blue-600 text-sm p-1 rounded-full hover:bg-gray-100 transition"
            >
              <FaEdit />
            </button>
          )}
        </h4>
        <p className="text-lg text-gray-700 font-semibold bg-gray-50 p-3 rounded-lg border-r-4 border-current">
          {subjects}
        </p>
      </div>

      {/* Points */}
      <div className="relative mb-8">
        <div className="absolute top-0 left-0">
          {currentUser && (
            <button
              onClick={onEdit}
              className="text-gray-400 hover:text-blue-600 text-sm p-1 rounded-full hover:bg-gray-100 transition"
              title="تعديل النقاط"
            >
              <FaEdit />
            </button>
          )}
        </div>
        <ul className="space-y-4 pt-2">
          {points.map((point, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <FaCheck className="text-green-500 mt-1 shrink-0" />
              <span className="text-gray-600 font-medium">{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex items-center justify-center gap-2 w-full py-4 rounded-xl text-white font-bold text-lg shadow-md transition-transform hover:-translate-y-1 ${btnColorClass}`}
      >
        <FaWhatsapp className="text-2xl" />
        تواصل عبر واتساب
      </a>
    </div>
  );
};

const Services = () => {
  const [data, setData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const { currentUser } = useAuth();

  const whatsappUrl =
    "https://wa.me/966502708817?text=السلام%20عليكم،%20أرغب%20في%20التواصل%20بخصوص%20الدروس";

  useEffect(() => {
    const docRef = doc(db, "sections", "services");
    const unsubscribe = onSnapshot(
      docRef,
      (docSnap) => {
        if (docSnap.exists()) {
          setData(docSnap.data());
        }
      },
      (error) => {
        console.error("Error fetching services:", error);
      }
    );

    return () => unsubscribe();
  }, []);

  const engineeringTitle =
    data?.engineeringTitle || "تواصل مع مدرس خصوصي موثوق ومعتمد";
  const engineeringSubjects =
    data?.engineeringSubjects || "هندسة الاتصالات – الهندسة الكهربائية";
  const engineeringDesc =
    data?.engineeringDescription ||
    "تبسيط المناهج الجامعية المعقدة\nشرح عملي ونظري شامل\nمتابعة مستمرة حتى الفهم الكامل";

  const lawTitle = data?.lawTitle || "تواصل مع مدرس خصوصي موثوق ومعتمد";
  const lawSubjects = data?.lawSubjects || "مواد البرمجة";
  const lawDesc =
    data?.lawDescription ||
    "شرح مبسط وواضح للمواد\nأمثلة قانونية عملية\nتحضير شامل للاختبارات";

  // Convert newline separated string to array for points
  const engineeringPoints = engineeringDesc.split("\n");
  const lawPoints = lawDesc.split("\n");

  const handleEdit = () => {
    setIsEditing(true);
  };

  return (
    <section id="services" className="py-20 bg-gray-50 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 relative">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 inline-flex items-center gap-3">
            تخصصات التدريس
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            اقدم شروحات متخصصة في المجالات الهندسية والبرمجية لضمان التفوق
            الأكاديمي
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Engineering Column (Right) */}
          <ServiceCard
            title={engineeringTitle}
            subjects={engineeringSubjects}
            points={engineeringPoints}
            icon={<FaCogs />}
            colorClass="text-blue-600"
            btnColorClass="bg-blue-600 hover:bg-blue-700"
            whatsappUrl={whatsappUrl}
            onEdit={handleEdit}
          />

          {/* Law/Other Column (Left) */}
          <ServiceCard
            title={lawTitle}
            subjects={lawSubjects}
            points={lawPoints}
            icon={<FaGavel />}
            colorClass="text-indigo-900"
            btnColorClass="bg-indigo-900 hover:bg-indigo-800"
            whatsappUrl={whatsappUrl}
            onEdit={handleEdit}
          />
        </div>
      </div>

      {/* Edit Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={() => setIsEditing(false)}
              className="absolute top-4 left-4 text-gray-500 hover:text-red-500 z-10"
            >
              <FaTimes size={24} />
            </button>
            <div className="p-2">
              <ServicesEditor onClose={() => setIsEditing(false)} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Services;
