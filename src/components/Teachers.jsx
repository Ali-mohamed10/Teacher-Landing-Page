import { useState, useEffect } from "react";
import TeacherCard from "./TeacherCard";
import { db } from "../Firebase/firebase.config";
import { doc, onSnapshot } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";
import { FaEdit, FaTimes } from "react-icons/fa";
import TeacherCardEditor from "./admin/TeacherCardEditor";

const Teachers = () => {
  const [data, setData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const { currentUser } = useAuth();

  useEffect(() => {
    const docRef = doc(db, "sections", "teacherCard");
    const unsubscribe = onSnapshot(
      docRef,
      (docSnap) => {
        if (docSnap.exists()) {
          setData(docSnap.data());
        }
      },
      (error) => {
        console.error("Error fetching teacher data:", error);
      }
    );

    return () => unsubscribe();
  }, []);

  const name = data?.name;
  const roleType = data?.roleType ? data.roleType.split("\n") : undefined;
  const subjects = data?.subjects ? data.subjects.split("\n") : undefined;
  const location = data?.location;
  const whatsappNumber = data?.whatsappNumber;

  const handleEdit = () => {
    setIsEditing(true);
  };

  return (
    <section className="py-20 bg-gray-50 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 inline-flex items-center gap-3">
            نخبة من المعلمين
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            أفضل المعلمين الموثوقين لتقديم دروس خصوصية بجودة عالية
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {/* Displaying dynamic card */}
          <TeacherCard
            name={name}
            roleType={roleType}
            subjects={subjects}
            location={location}
            whatsappNumber={whatsappNumber}
            onEdit={handleEdit}
          />
        </div>
      </div>

      {/* Edit Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={() => setIsEditing(false)}
              className="absolute top-4 left-4 text-gray-500 hover:text-red-500 z-10"
            >
              <FaTimes size={24} />
            </button>
            <div className="p-2">
              <TeacherCardEditor onClose={() => setIsEditing(false)} />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Teachers;
