// pages/index.js
import { useState } from "react";
import NoticeForm from "../components/NoticeForm";
import NoticeList from "../components/NoticeList";

export default function Home() {
  const [refresh, setRefresh] = useState(false);
  const [editingNotice, setEditingNotice] = useState(null);

  function handleNoticeSaved() {
    setRefresh((prev) => !prev);
    setEditingNotice(null);
  }

  function handleEdit(notice) {
    setEditingNotice(notice);
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <header className="bg-white border-b border-[#E5E7EB] sticky top-0 z-10">
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-sm shadow-blue-200 shrink-0">
            <span className="text-lg">📋</span>
          </div>

          <div>
            <h1 className="text-lg font-bold text-[#111827] tracking-tight">
              Notice Board
            </h1>
            <p className="text-xs text-[#6B7280]">
              Post and track announcements
            </p>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-[1300px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8">
          <section className="lg:sticky lg:top-24 self-start">
            <NoticeForm
              onNoticeAdded={handleNoticeSaved}
              editingNotice={editingNotice}
            />
          </section>

          <section>
            <NoticeList
              refresh={refresh}
              onEdit={handleEdit}
            />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-[1300px] mx-auto px-4 sm:px-6 py-8 text-center text-xs text-[#6B7280]">
        Built with Next.js, Prisma &amp; TiDB
      </footer>
    </div>
  );
}