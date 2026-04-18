"use client";

import React, { useState } from "react";
import { 
  Eye, 
  Edit2, 
  Trash2, 
  MoreVertical, 
  Phone, 
  Mail, 
  BookOpen, 
  Calendar,
  CheckCircle2,
  XCircle,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Search,
  Download,
  Filter,
  User,
  ShieldCheck,
  Clock,
  ClipboardList,
  MapPin,
  Building2,
  Wallet,
  FileText,
  Lock,
  UserPlus
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Teacher {
  id: string;
  name: string;
  employeeId: string;
  subject: string;
  classes: string[];
  phone: string;
  email: string;
  status: "Active" | "Inactive";
  photo: string;
  joiningDate: string;
  qualification: string;
}

const mockTeachers: Teacher[] = [
  {
    id: "1",
    name: "Dr. Sarah Wilson",
    employeeId: "TCH-2024-001",
    subject: "Mathematics",
    classes: ["10-A", "10-B", "12-A"],
    phone: "+91 98765 43210",
    email: "sarah.w@school.com",
    status: "Active",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    joiningDate: "2024-01-15",
    qualification: "PhD in Mathematics"
  },
  {
    id: "2",
    name: "James Anderson",
    employeeId: "TCH-2024-002",
    subject: "Physics",
    classes: ["11-A", "11-C"],
    phone: "+91 98765 43211",
    email: "james.a@school.com",
    status: "Active",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
    joiningDate: "2024-02-10",
    qualification: "M.Sc Physics, B.Ed"
  },
  {
    id: "3",
    name: "Emily Chen",
    employeeId: "TCH-2024-003",
    subject: "English",
    classes: ["9-A", "9-B", "10-C"],
    phone: "+91 98765 43212",
    email: "emily.c@school.com",
    status: "Inactive",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    joiningDate: "2024-03-05",
    qualification: "MA English Literature"
  }
];

interface TeachertableProps {
  onAddTeacher?: () => void;
}

export default function Teachertable({ onAddTeacher }: TeachertableProps) {
  const [teachers, setTeachers] = useState<Teacher[]>(mockTeachers);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [profileView, setProfileView] = useState(false);

  const toggleStatus = (id: string) => {
    setTeachers(teachers.map(t => 
      t.id === id ? { ...t, status: t.status === "Active" ? "Inactive" : "Active" } : t
    ));
  };

  const deleteTeacher = (id: string) => {
    if (confirm("Are you sure you want to delete this teacher?")) {
      setTeachers(teachers.filter(t => t.id !== id));
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
      {/* Table Toolbar */}
      <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            id="teacher-search"
            type="text" 
            placeholder="Search by name, ID or subject..." 
            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none"
          />
        </div>
        <div className="flex items-center gap-2">
          <button id="btn-filter-teachers" className="flex items-center gap-2 px-3 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-sm font-medium transition-colors">
            <Filter size={16} />
            Filters
          </button>
          <button id="btn-export-teachers" className="flex items-center gap-2 px-3 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-sm font-medium transition-colors">
            <Download size={16} />
            Export
          </button>
          <div className="h-6 w-[1px] bg-gray-200 dark:bg-gray-700 mx-1" />
          <button 
            onClick={onAddTeacher}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all shadow-md shadow-blue-500/20 text-sm font-semibold active:scale-95"
          >
            <UserPlus size={16} />
            Add Teacher
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/50 dark:bg-gray-800/50">
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Photo & Name</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee ID</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Subject</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Classes</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Phone</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {teachers.map((teacher) => (
              <tr key={teacher.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-100 group-hover:border-blue-200 transition-colors">
                      <img src={teacher.photo} alt={teacher.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm">{teacher.name}</p>
                      <p className="text-xs text-gray-500">{teacher.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-mono text-gray-600 dark:text-gray-400">{teacher.employeeId}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs font-medium">
                    {teacher.subject}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1">
                    {teacher.classes.map((cls) => (
                      <span key={cls} className="px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-[10px] font-medium border border-gray-200 dark:border-gray-700">
                        {cls}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                  {teacher.phone}
                </td>
                <td className="px-6 py-4">
                  <button 
                    onClick={() => toggleStatus(teacher.id)}
                    className={cn(
                      "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-all active:scale-95",
                      teacher.status === "Active" 
                        ? "bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400" 
                        : "bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400"
                    )}
                  >
                    {teacher.status === "Active" ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                    {teacher.status}
                  </button>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button 
                      onClick={() => {
                        setSelectedTeacher(teacher);
                        setProfileView(true);
                      }}
                      className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                      title="View Profile"
                    >
                      <Eye size={18} />
                    </button>
                    <button className="p-1.5 text-gray-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all" title="Edit">
                      <Edit2 size={18} />
                    </button>
                    <button 
                      onClick={() => deleteTeacher(teacher.id)}
                      className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="p-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
        <p className="text-xs text-gray-500">Showing 1 to {teachers.length} of {teachers.length} teachers</p>
        <div className="flex items-center gap-2">
          <button className="p-1 rounded border border-gray-200 dark:border-gray-700 text-gray-400 cursor-not-allowed">
            <ChevronLeft size={16} />
          </button>
          <button className="w-8 h-8 rounded bg-blue-600 text-white text-xs font-medium">1</button>
          <button className="p-1 rounded border border-gray-200 dark:border-gray-700 text-gray-600 hover:bg-gray-50 transition-colors">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Teacher Profile Modal */}
      {profileView && selectedTeacher && (
        <TeacherProfileModal 
          teacher={selectedTeacher} 
          onClose={() => setProfileView(false)} 
        />
      )}
    </div>
  );
}

function TeacherProfileModal({ teacher, onClose }: { teacher: Teacher, onClose: () => void }) {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview", icon: User },
    { id: "classes", label: "Classes & Subjects", icon: BookOpen },
    { id: "timetable", label: "Timetable", icon: Clock },
    { id: "attendance", label: "Attendance", icon: ClipboardList },
    { id: "leaves", label: "Leaves", icon: FileText },
    { id: "documents", label: "Documents", icon: ShieldCheck },
  ];

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-8 bg-black/60 backdrop-blur-sm transition-all duration-300">
      <div className="bg-white dark:bg-gray-900 w-full max-w-5xl h-[85vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Header Profile Header */}
        <div className="relative h-32 bg-gradient-to-r from-blue-600 to-indigo-700 shrink-0">
          <button 
            onClick={onClose}
            className="absolute right-4 top-4 p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-all backdrop-blur-md"
          >
            <XCircle size={24} />
          </button>
          
          <div className="absolute -bottom-12 left-8 flex items-end gap-6">
            <div className="w-24 h-24 rounded-2xl overflow-hidden border-4 border-white dark:border-gray-900 shadow-xl bg-white">
              <img src={teacher.photo} alt={teacher.name} className="w-full h-full object-cover" />
            </div>
            <div className="mb-2">
              <h2 className="text-2xl font-bold text-white mb-1">{teacher.name}</h2>
              <div className="flex items-center gap-3">
                <span className="text-white/80 text-sm flex items-center gap-1.5"><ShieldCheck size={14} /> {teacher.employeeId}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                <span className="text-white/80 text-sm flex items-center gap-1.5"><BookOpen size={14} /> {teacher.subject}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="mt-16 px-8 border-b border-gray-100 dark:border-gray-800 flex items-center gap-8 overflow-x-auto scrollbar-hide shrink-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "pb-4 text-sm font-medium transition-all relative flex items-center gap-2 whitespace-nowrap",
                activeTab === tab.id 
                  ? "text-blue-600 dark:text-blue-400" 
                  : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              )}
            >
              <tab.icon size={18} />
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400 rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="space-y-6">
                <SectionTitle title="Personal Details" />
                <DetailItem label="Full Name" value={teacher.name} icon={<User size={16} />} />
                <DetailItem label="Email" value={teacher.email} icon={<Mail size={16} />} />
                <DetailItem label="Phone" value={teacher.phone} icon={<Phone size={16} />} />
                <DetailItem label="Date of Birth" value="12 May 1988" icon={<Calendar size={16} />} />
              </div>
              
              <div className="space-y-6">
                <SectionTitle title="Professional Info" />
                <DetailItem label="Qualification" value={teacher.qualification} icon={<ClipboardList size={16} />} />
                <DetailItem label="Experience" value="8 Years" icon={<Clock size={16} />} />
                <DetailItem label="Joining Date" value={teacher.joiningDate} icon={<Calendar size={16} />} />
                <DetailItem label="Status" value={teacher.status} status={teacher.status} />
              </div>

              <div className="space-y-6">
                <SectionTitle title="Contact & Address" />
                <DetailItem label="Residential Address" value="123 Academic Street, Knowledge Park, New Delhi - 110001" icon={<MapPin size={16} />} />
                <DetailItem label="Office Location" value="Block B, Teacher's Lounge, 2nd Floor" icon={<Building2 size={16} />} />
                <DetailItem label="Emergency Contact" value="+91 99887 76655" icon={<Phone size={16} />} />
              </div>
            </div>
          )}

          {activeTab === "classes" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {teacher.classes.map((cls, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30 flex items-center justify-between group hover:border-blue-200 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                        {cls}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-gray-100">{teacher.subject}</p>
                        <p className="text-xs text-gray-500 font-medium">Class Section {cls.split('-')[1] || 'Main'}</p>
                      </div>
                    </div>
                    <button className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                      <ExternalLink size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "timetable" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="grid grid-cols-6 gap-2 min-w-[600px]">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center p-2 font-bold text-xs uppercase tracking-wider text-gray-400 border-b border-gray-100 mb-4">{day}</div>
                  ))}
                  {Array.from({ length: 18 }).map((_, i) => (
                    <div key={i} className={cn(
                      "p-3 rounded-lg border text-[10px] font-medium transition-all group cursor-pointer",
                      i % 7 === 0 ? "bg-blue-50 border-blue-100 text-blue-600" : 
                      i % 5 === 0 ? "bg-amber-50 border-amber-100 text-amber-600" :
                      "bg-white border-dashed border-gray-200 text-gray-300 hover:border-blue-300"
                    )}>
                       {i % 7 === 0 ? "09:00 - 10:00 (Maths)" : 
                        i % 5 === 0 ? "11:30 - 12:30 (Physics)" : "Free Period"}
                    </div>
                  ))}
               </div>
            </div>
          )}

          {activeTab === "attendance" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <StatCard label="Total Working Days" value="22" color="blue" />
                  <StatCard label="Present Days" value="20" color="green" />
                  <StatCard label="Absent/Leaves" value="2" color="red" />
               </div>
               <div className="p-4 rounded-xl border border-gray-200 dark:border-gray-800">
                  <h4 className="font-semibold mb-4 flex items-center gap-2"><Calendar size={18} /> Monthly Calendar</h4>
                  {/* Mock Calendar Grid */}
                  <div className="grid grid-cols-7 gap-2">
                    {Array.from({ length: 30 }).map((_, i) => (
                      <div key={i} className={cn(
                        "h-12 flex items-center justify-center rounded-lg text-xs font-bold",
                        i === 5 || i === 12 ? "bg-red-50 text-red-500" : "bg-green-50 text-green-500"
                      )}>
                        {i + 1}
                      </div>
                    ))}
                  </div>
               </div>
            </div>
          )}

          {activeTab === "leaves" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-4">
               {[
                 { type: 'Sick Leave', date: '10-12 Mar 2024', status: 'Approved', reason: 'Flu symptoms' },
                 { type: 'Casual Leave', date: '05 Feb 2024', status: 'Approved', reason: 'Family function' },
                 { type: 'Medical Leave', date: '15-20 Jan 2024', status: 'Rejected', reason: 'Incomplete documents' }
               ].map((leave, i) => (
                 <div key={i} className="p-4 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center justify-between">
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400">
                        <FileText size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-sm">{leave.type}</p>
                        <p className="text-xs text-gray-500">{leave.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={cn(
                        "px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight",
                        leave.status === 'Approved' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                      )}>{leave.status}</span>
                      <p className="text-[10px] text-gray-400 mt-1">{leave.reason}</p>
                    </div>
                 </div>
               ))}
            </div>
          )}

          {activeTab === "documents" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 grid grid-cols-1 md:grid-cols-2 gap-4">
               {['Aadhar Card', 'PAN Card', 'B.Ed Certificate', 'M.Ed Degree', 'Previous Experience Letter'].map(doc => (
                 <div key={doc} className="p-4 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center justify-between group active:scale-[0.98] transition-all cursor-pointer hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded bg-amber-50 text-amber-600 flex items-center justify-center">
                        <FileText size={20} />
                      </div>
                      <span className="text-sm font-medium">{doc}</span>
                    </div>
                    <button className="text-blue-600 hover:underline text-xs flex items-center gap-1 font-bold">
                      View <ExternalLink size={12} />
                    </button>
                 </div>
               ))}
            </div>
          )}
        </div>

        {/* Action Footer */}
        <div className="p-6 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/50 flex items-center justify-between">
           <div className="flex gap-2">
              <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-50 transition-all">
                <Edit2 size={16} /> Edit Profile
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-50 transition-all">
                <Lock size={16} /> Reset Password
              </button>
           </div>
           <button 
            onClick={onClose}
            className="px-6 py-2 bg-gray-900 dark:bg-blue-600 text-white rounded-lg text-sm font-semibold hover:opacity-90 transition-all"
           >
             Close View
           </button>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ title }: { title: string }) {
  return <h4 className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-4">{title}</h4>;
}

function DetailItem({ label, value, icon, status }: { label: string; value: string; icon?: React.ReactNode; status?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-xs text-gray-400 font-medium">{label}</span>
      <div className="flex items-center gap-2.5">
        {icon && <span className="text-gray-400">{icon}</span>}
        {status ? (
          <span className={cn(
            "px-2.5 py-0.5 rounded-full text-xs font-bold",
            status === "Active" ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
          )}>{status}</span>
        ) : (
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">{value}</span>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, color }: { label: string; value: string; color: 'blue' | 'green' | 'red' }) {
  const styles = {
    blue: "bg-blue-50 border-blue-100 text-blue-600",
    green: "bg-green-50 border-green-100 text-green-600",
    red: "bg-red-50 border-red-100 text-red-600"
  };
  
  return (
    <div className={cn("p-4 rounded-2xl border text-center shadow-sm", styles[color])}>
      <p className="text-xs font-bold uppercase tracking-wider mb-1 opacity-70">{label}</p>
      <p className="text-3xl font-black">{value}</p>
    </div>
  );
}
