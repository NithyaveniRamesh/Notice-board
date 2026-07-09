// components/NoticeForm.js
import { useEffect, useState } from "react";

export default function NoticeForm({
  onNoticeAdded,
  editingNotice,
}) {
  const emptyForm = {
    title: "",
    body: "",
    category: "",
    priority: "",
    publishDate: "",
    image: "",
  };

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingNotice) {
      setForm({
        title: editingNotice.title || "",
        body: editingNotice.body || "",
        category: editingNotice.category || "",
        priority: editingNotice.priority || "",
        publishDate: editingNotice.publishDate
          ? editingNotice.publishDate.slice(0, 10)
          : "",
        image: editingNotice.image || "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingNotice]);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const isEditing = !!editingNotice;

    const response = await fetch(
      isEditing
        ? `/api/notices/${editingNotice.id}`
        : "/api/notices",
      {
        method: isEditing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      }
    );

    const data = await response.json();

    if (data.success) {
      alert(
        isEditing
          ? "Notice Updated Successfully!"
          : "Notice Added Successfully!"
      );

      setForm(emptyForm);

      if (onNoticeAdded) {
        onNoticeAdded();
      }
    } else {
      alert(data.message);
    }
  }

  const inputClasses =
    "w-full px-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-[#111827] placeholder-[#6B7280] shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition duration-150";

  return (
    <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm p-6 hover:shadow-md transition-shadow duration-200">
      <h2 className="text-lg font-bold text-[#111827] mb-1">
        {editingNotice ? "Edit Notice" : "Create Notice"}
      </h2>

      <p className="text-sm text-[#6B7280] mb-5">
        {editingNotice
          ? "Update the selected notice."
          : "Fill in the details below to publish a new notice."}
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-bold text-[#111827] mb-1.5">
            Title
          </label>

          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Title"
            className={inputClasses}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-[#111827] mb-1.5">
            Notice Body
          </label>

          <textarea
            name="body"
            rows={4}
            value={form.body}
            onChange={handleChange}
            placeholder="Notice Body"
            className={`${inputClasses} resize-none`}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-[#111827] mb-1.5">
            Category
          </label>

          <select
  name="category"
  value={form.category}
  onChange={handleChange}
  className={inputClasses}
  required
>
  <option value="">Select Category</option>
  <option value="Exam">Exam</option>
  <option value="Event">Event</option>
  <option value="General">General</option>
        </select>
        </div>

        <div>
          <label className="block text-sm font-bold text-[#111827] mb-1.5">
            Priority
          </label>

          <select
            name="priority"
            value={form.priority}
            onChange={handleChange}
            className={inputClasses}
            required
          >
            <option value="">Select Priority</option>
            <option value="Normal">Normal</option>
            <option value="Urgent">Urgent</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-bold text-[#111827] mb-1.5">
            Publish Date
          </label>

          <input
            type="date"
            name="publishDate"
            value={form.publishDate}
            onChange={handleChange}
            className={inputClasses}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-[#111827] mb-1.5">
            Image URL
          </label>

          <input
            type="text"
            name="image"
            value={form.image}
            onChange={handleChange}
            placeholder="Image URL (optional)"
            className={inputClasses}
          />
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold py-2.5 rounded-lg shadow-md shadow-blue-200 hover:from-blue-700 hover:to-blue-600 hover:shadow-lg active:scale-[0.99] transition-all duration-150"
        >
          <span className="text-lg">
            {editingNotice ? "✏️" : "+"}
          </span>

          {editingNotice ? "Update Notice" : "Add Notice"}
        </button>
      </form>
    </div>
  );
}