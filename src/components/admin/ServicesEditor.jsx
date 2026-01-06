import React, { useState, useEffect } from "react";
import { db } from "../../Firebase/firebase.config";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { FaSave, FaSpinner } from "react-icons/fa";
import PointsListEditor from "./PointsListEditor";

const ServicesEditor = ({ onClose }) => {
  const [formData, setFormData] = useState({
    engineeringTitle: "تواصل مع مدرس خصوصي موثوق ومعتمد",
    engineeringSubjects: "هندسة الاتصالات – الهندسة الكهربائية",
    engineeringDescription:
      "تبسيط المناهج الجامعية المعقدة\nشرح عملي ونظري شامل\nمتابعة مستمرة حتى الفهم الكامل",
    lawTitle: "تواصل مع مدرس خصوصي موثوق ومعتمد",
    lawSubjects: "مواد البرمجة",
    lawDescription:
      "شرح مبسط وواضح للمواد\nأمثلة قانونية عملية\nتحضير شامل للاختبارات",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const docRef = doc(db, "sections", "services");
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setFormData((prev) => ({ ...prev, ...docSnap.data() }));
        }
      } catch (error) {
        console.error("Error fetching services data:", error);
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
      const docRef = doc(db, "sections", "services");
      await setDoc(docRef, formData, { merge: true });
      setMessage({ text: "تم الحفظ بنجاح!", type: "success" });

      // Close modal after short delay to show success message
      setTimeout(() => {
        if (onClose) onClose();
      }, 1000);
    } catch (error) {
      console.error("Error saving service data:", error);
      setMessage({ text: "حدث خطأ أثناء الحفظ", type: "error" });
    } finally {
      setSaving(false);
      // Clear message after 3 seconds
      setTimeout(() => setMessage({ text: "", type: "" }), 3000);
    }
  };

  if (loading) {
    return <div className="text-center py-4">جاري التحميل...</div>;
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8 font-cairo">
      <h2 className="text-xl font-bold mb-4 border-b pb-2 text-gray-800">
        تعديل قسم التخصصات (Services)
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Engineering Section */}
          <div className="space-y-4">
            <h3 className="font-semibold text-blue-600">التخصص الهندسي</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                العنوان
              </label>
              <input
                type="text"
                name="engineeringTitle"
                value={formData.engineeringTitle}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                التخصصات (سطر واحد)
              </label>
              <input
                type="text"
                name="engineeringSubjects"
                value={formData.engineeringSubjects || ""}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
                placeholder="مثال: هندسة الاتصالات – الهندسة الكهربائية"
              />
            </div>
            <div>
              <PointsListEditor
                value={formData.engineeringDescription}
                label="نقاط الوصف (التخصص الهندسي)"
                onChange={(newValue) =>
                  setFormData((prev) => ({
                    ...prev,
                    engineeringDescription: newValue,
                  }))
                }
                placeholder="أدخل ميزة أو خدمة..."
              />
            </div>
          </div>

          {/* Law/Other Section */}
          <div className="space-y-4">
            <h3 className="font-semibold text-indigo-600">
              التخصص الآخر (القانون/البرمجة)
            </h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                العنوان
              </label>
              <input
                type="text"
                name="lawTitle"
                value={formData.lawTitle}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                التخصصات (سطر واحد)
              </label>
              <input
                type="text"
                name="lawSubjects"
                value={formData.lawSubjects || ""}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
                placeholder="مثال: مواد البرمجة"
              />
            </div>
            <div>
              <PointsListEditor
                value={formData.lawDescription}
                label="نقاط الوصف (التخصص الآخر)"
                onChange={(newValue) =>
                  setFormData((prev) => ({ ...prev, lawDescription: newValue }))
                }
                placeholder="أدخل ميزة أو خدمة..."
              />
            </div>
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

export default ServicesEditor;
