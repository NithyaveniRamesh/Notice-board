// components/NoticeList.js
import { useEffect, useState } from "react";

export default function NoticeList({ refresh, onEdit }) {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    fetchNotices();
  }, [refresh]);

  async function fetchNotices() {
    const response = await fetch("/api/notices");
    const data = await response.json();

    if (data.success) {
      setNotices(data.data);
    }
  }

  async function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this notice?"
    );

    if (!confirmDelete) return;

    const response = await fetch(`/api/notices/${id}`, {
      method: "DELETE",
    });

    const data = await response.json();

    if (data.success) {
      alert("Notice deleted successfully!");
      fetchNotices();
    } else {
      alert(data.message);
    }
  }

  function formatDate(dateStr) {
    const d = new Date(dateStr);
    const day = String(d.getDate()).padStart(2, "0");
    const month = d.toLocaleString("en-US", { month: "short" });
    const year = d.getFullYear();

    return `${day} ${month} ${year}`;
  }

  function priorityClasses(priority) {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-700";

      case "Medium":
        return "bg-yellow-100 text-yellow-700";

      case "Low":
        return "bg-green-100 text-green-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  }

  return (
    <div>
      <h2 className="text-lg font-bold text-[#111827] mb-4">
        All Notices
      </h2>

      {notices.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center bg-white border border-dashed border-[#E5E7EB] rounded-2xl py-16 px-6">
          <div className="text-5xl mb-4">📭</div>

          <h3 className="text-base font-bold text-[#111827] mb-1">
            No notices yet
          </h3>

          <p className="text-sm text-[#6B7280]">
            Create your first notice using the form.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {notices.map((notice) => (
            <div
              key={notice.id}
              className="bg-white border border-[#E5E7EB] rounded-2xl shadow-sm p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
            >
              {notice.image && (
                <img
                  src={notice.image}
                  alt={notice.title}
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                  className="w-full h-40 object-cover rounded-xl mb-4"
                />
              )}

              <h3 className="text-lg font-bold text-[#111827] mb-2">
                {notice.title}
              </h3>

              <p className="text-sm text-[#6B7280] mb-4 leading-relaxed">
                {notice.body}
              </p>

              <div className="flex flex-wrap gap-2 mb-3">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                  {notice.category}
                </span>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${priorityClasses(
                    notice.priority
                  )}`}
                >
                  {notice.priority}
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-500 mb-5">
                <span>📅</span>
                <span>{formatDate(notice.publishDate)}</span>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => onEdit(notice)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition"
                >
                  ✏️ Edit
                </button>

                <button
                  onClick={() => handleDelete(notice.id)}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-medium transition"
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}