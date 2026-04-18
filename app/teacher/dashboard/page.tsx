import React from "react";

export default function TeacherDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Teacher Dashboard</h1>
        <div className="flex gap-3">
          <button className="bg-white border text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
            View Schedule
          </button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            Post Assignment
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Total Classes", value: "6" },
          { label: "Active Students", value: "185" },
          { label: "Pending Grades", value: "12" },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-4">Upcoming Classes</h2>
          <div className="space-y-4">
            {[
              { time: "09:00 AM", subject: "Advanced Mathematics", room: "Room 102" },
              { time: "11:30 AM", subject: "Quantum Physics", room: "Room 405" },
              { time: "02:00 PM", subject: "Intro to Logic", room: "Online" },
            ].map((cls, i) => (
              <div key={i} className="flex justify-between items-center py-3 border-b last:border-0 border-gray-50">
                <div>
                  <p className="text-sm font-semibold text-gray-900">{cls.subject}</p>
                  <p className="text-xs text-gray-500">{cls.room}</p>
                </div>
                <p className="text-sm font-medium text-blue-600">{cls.time}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-4">Announcements</h2>
          <div className="space-y-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm font-medium text-blue-800">Final exams start next week!</p>
              <p className="text-xs text-blue-600 mt-1">Please ensure all grades are submitted by Friday.</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-sm font-medium text-green-800">New curriculum available</p>
              <p className="text-xs text-green-600 mt-1">Download the 2026 science syllabus.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
