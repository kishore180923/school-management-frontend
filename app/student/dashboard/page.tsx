import React from "react";

export default function StudentDashboard() {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 rounded-2xl text-white shadow-lg overflow-hidden relative">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">Welcome back, Alex!</h1>
          <p className="text-blue-100">You have 2 assignments due today. Keep up the great work!</p>
        </div>
        {/* Decorative circle */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-lg font-semibold mb-4">My Courses</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { name: "Mathematics", progress: 75, color: "bg-blue-500" },
                { name: "Physics", progress: 40, color: "bg-purple-500" },
                { name: "Chemistry", progress: 90, color: "bg-green-500" },
                { name: "History", progress: 60, color: "bg-orange-500" },
              ].map((course, i) => (
                <div key={i} className="p-4 border border-gray-100 rounded-lg hover:border-blue-200 transition-all group">
                  <p className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">{course.name}</p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${course.color}`} 
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                    <span className="text-xs font-semibold text-gray-500">{course.progress}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-lg font-semibold mb-4">Latest Results</h2>
            <div className="space-y-4">
              {[
                { subject: "Calculus Quiz", score: "A", date: "Oct 12, 2026" },
                { subject: "Physics Lab", score: "B+", date: "Oct 10, 2026" },
              ].map((res, i) => (
                <div key={i} className="flex justify-between items-center p-3 rounded-lg border border-gray-50 bg-gray-50/30">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{res.subject}</p>
                    <p className="text-xs text-gray-500">{res.date}</p>
                  </div>
                  <span className="px-3 py-1 bg-white border rounded text-sm font-bold text-blue-600">{res.score}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h2 className="text-lg font-semibold mb-4">Deadlines</h2>
            <div className="space-y-4">
              {[
                { task: "Math Homework", due: "Today", priority: "High" },
                { task: "Science Project", due: "Tomorrow", priority: "Medium" },
                { task: "History Essay", due: "3 days", priority: "Low" },
              ].map((task, i) => (
                <div key={i} className="flex gap-4">
                  <div className={`w-1 shrink-0 rounded-full ${
                    task.priority === 'High' ? 'bg-red-500' : task.priority === 'Medium' ? 'bg-yellow-500' : 'bg-blue-500'
                  }`} />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{task.task}</p>
                    <p className="text-xs text-gray-500">Due: {task.due}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
