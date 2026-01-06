import React from "react";
import { FaTrash, FaPlus } from "react-icons/fa";

const PointsListEditor = ({ value, onChange, label, placeholder }) => {
  // Ensure we have an array of strings, split by newline
  const points = value ? value.split("\n") : [];

  const handlePointChange = (index, newPoint) => {
    const newPoints = [...points];
    newPoints[index] = newPoint;
    onChange(newPoints.join("\n"));
  };

  const handleAddPoint = () => {
    const newPoints = [...points, ""];
    onChange(newPoints.join("\n"));
  };

  const handleDeletePoint = (index) => {
    const newPoints = points.filter((_, i) => i !== index);
    onChange(newPoints.join("\n")); // This will update the parent string
  };

  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
      <label className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
        {label}
        <span className="text-xs font-normal text-gray-500 bg-white px-2 py-1 rounded-full border">
          {points.length} نقاط
        </span>
      </label>

      <div className="space-y-3">
        {points.map((point, index) => (
          <div key={index} className="flex items-center gap-2 group">
            <span className="text-gray-400 text-xs w-6 text-center">
              {index + 1}
            </span>
            <input
              type="text"
              value={point}
              onChange={(e) => handlePointChange(index, e.target.value)}
              className="flex-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm"
              placeholder={placeholder || `نقطة رقم ${index + 1}`}
            />
            <button
              type="button"
              onClick={() => handleDeletePoint(index)}
              className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
              title="حذف هذه النقطة"
            >
              <FaTrash size={14} />
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={handleAddPoint}
        className="mt-4 flex items-center gap-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 px-4 py-2 rounded-md transition-all text-sm font-bold border border-dashed border-blue-300 w-full justify-center hover:border-blue-500"
      >
        <FaPlus size={12} />
        <span>إضافة نقطة جديدة</span>
      </button>
    </div>
  );
};

export default PointsListEditor;
