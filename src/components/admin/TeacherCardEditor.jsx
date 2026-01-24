import { useState, useEffect } from "react";
import { db } from "../../Firebase/firebase.config";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { FaSave, FaSpinner } from "react-icons/fa";
import PointsListEditor from "./PointsListEditor";

const TeacherCardEditor = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: " ابو مالك المصري",
    roleType: "تدريس عن بعد\nتدريس حضوري",
    subjects: "كهربا\nاتصالات\nبرمجة",
    // location: "المملكة العربية السعودية / الرياض",
    whatsappNumber: "966502708817",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const docRef = doc(db, "sections", "teacherCard");
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setFormData((prev) => ({ ...prev, ...docSnap.data() }));
        }
      } catch (error) {
        console.error("Error fetching teacher data:", error);
        setMessage({ text: "فشل تحميل البيانات", type: "error" });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ text: "", type: "" });

    try {
      const docRef = doc(db, "sections", "teacherCard");
      await setDoc(docRef, formData, { merge: true });
      setMessage({ text: "تم الحفظ بنجاح!", type: "success" });

      setTimeout(() => {
        if (onClose) onClose();
      }, 1000);
    } catch (error) {
      console.error("Error saving teacher data:", error);
      setMessage({ text: "حدث خطأ أثناء الحفظ", type: "error" });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-center py-4">جاري التحميل...</div>;
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 font-cairo">
      <h2 className="text-xl font-bold mb-4 border-b pb-2 text-gray-800">
        تعديل بيانات المعلم
      </h2>

      {message.text && (
        <div
          className={`mb-4 p-3 rounded ${
            message.type === "success"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              اسم المعلم
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              الموقع
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
              placeholder="المملكة العربية السعودية / الرياض"
            />
          </div> */}

          <div className="md:col-span-2">
            <PointsListEditor
              value={formData.roleType}
              label="أنواع التدريس"
              onChange={(newValue) =>
                setFormData((prev) => ({ ...prev, roleType: newValue }))
              }
              placeholder="مثال: تدريس عن بعد"
            />
          </div>

          <div className="md:col-span-2">
            <PointsListEditor
              value={formData.subjects}
              label="التخصصات"
              onChange={(newValue) =>
                setFormData((prev) => ({ ...prev, subjects: newValue }))
              }
              placeholder="مثال: كهرباء"
            />
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={saving}
            className={`flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors ${
              saving ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {saving ? <FaSpinner className="animate-spin" /> : <FaSave />}
            <span>حفظ التغييرات</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default TeacherCardEditor;
