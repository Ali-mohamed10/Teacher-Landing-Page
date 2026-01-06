import { FaChevronLeft, FaMapMarkerAlt, FaEdit } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";

const TeacherCard = ({
  name = " ابو مالك المصري",
  roleType = ["تدريس عن بعد", "تدريس حضوري"],
  subjects = ["كهربا", "اتصالات", "برمجة"],
  location = "المملكة العربية السعودية / الرياض",
  image = "https://img.freepik.com/free-vector/businessman-character-avatar-isolated_24877-60111.jpg?t=st=1717531234~exp=1717534834~hmac=...",
  whatsappNumber = "966502708817",
  onEdit,
}) => {
  const { currentUser } = useAuth();

  return (
    <div className="bg-white rounded-4xl shadow-xl p-6 w-full max-w-[350px] font-cairo flex flex-col items-center hover:shadow-2xl transition-all duration-300 border border-gray-100">
      {/* Profile Image Container */}
      <div className="relative mb-3">
        {/* Soft shadow behind the image */}
        <div className="absolute inset-0 bg-teal-500 rounded-full blur-xl opacity-20 transform translate-y-2"></div>
        <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg bg-teal-500">
          {/* Placeholder for the vector art style avatar shown in user image */}
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
            // Fallback to a color block if image fails to load
            onError={(e) => {
              e.target.style.display = "none";
              e.target.parentNode.classList.add(
                "flex",
                "items-center",
                "justify-center"
              );
              e.target.parentNode.innerHTML =
                '<span class="text-white text-4xl">👨‍🏫</span>';
            }}
          />
        </div>
      </div>

      {/* Name */}
      <h3 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        {name}
        {currentUser && (
          <button
            onClick={onEdit}
            className="text-gray-400 hover:text-blue-600 text-base p-1 rounded-full hover:bg-gray-100 transition"
          >
            <FaEdit />
          </button>
        )}
      </h3>

      {/* Teaching Types (Blue/Teal Tags) */}
      <div className="flex flex-wrap justify-center gap-3 mb-4 w-full relative">
        {currentUser && (
          <button
            onClick={onEdit}
            className="absolute -top-2 -right-2 text-gray-400 hover:text-blue-600 text-sm p-1 rounded-full hover:bg-gray-100 transition"
          >
            <FaEdit />
          </button>
        )}
        {roleType.map((type, idx) => (
          <span
            key={idx}
            className="bg-teal-50 text-teal-600 px-4 py-1.5 rounded-lg text-sm font-bold min-w-[100px] text-center"
          >
            {type}
          </span>
        ))}
      </div>

      {/* Subjects (Gray Tags) */}
      <div className="flex flex-wrap justify-center gap-2 mb-6 w-full relative">
        {currentUser && (
          <button
            onClick={onEdit}
            className="absolute -top-2 -right-2 text-gray-400 hover:text-blue-600 text-sm p-1 rounded-full hover:bg-gray-100 transition"
          >
            <FaEdit />
          </button>
        )}
        {subjects.map((subject, idx) => (
          <span
            key={idx}
            className="bg-gray-100 text-gray-600 px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-gray-200 transition-colors"
          >
            {subject}
          </span>
        ))}
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-gray-100 mb-4"></div>

      {/* Location */}
      <div className="flex items-center justify-center gap-3 text-gray-700 mb-6 w-full relative">
        {currentUser && (
          <button
            onClick={onEdit}
            className="absolute -top-2 -right-2 text-gray-400 hover:text-blue-600 text-sm p-1 rounded-full hover:bg-gray-100 transition"
          >
            <FaEdit />
          </button>
        )}
        <FaMapMarkerAlt className="text-gray-900 text-lg" />
        <span className="text-sm font-bold text-gray-600">{location}</span>
      </div>

      {/* Contact Button */}
      <div className="w-full flex justify-end">
        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gray-600 hover:bg-gray-700 text-white py-2.5 px-6 rounded-lg flex items-center gap-2 transition-all shadow-md hover:shadow-lg active:scale-95"
        >
          <FaChevronLeft className="text-sm" />
          <span className="font-bold">تواصل معي</span>
        </a>
      </div>
    </div>
  );
};

export default TeacherCard;
