"use client";

import React, { useState } from "react";
import {
    Eye,
    Edit2,
    Trash2,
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
    UserPlus,
    GraduationCap,
    History,
    TrendingUp,
    CreditCard,
    FileCheck
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Student {
    id: string;
    name: string;
    admissionNo: string;
    class: string;
    section: string;
    rollNo: string;
    parentContact: string;
    feesStatus: "Paid" | "Pending" | "Partial";
    status: "Active" | "Inactive";
    photo: string;
    email: string;
    dob: string;
    gender: string;
    fatherName: string;
    motherName: string;
}

const mockStudents: Student[] = [
    {
        id: "1",
        name: "Alex Johnson",
        admissionNo: "ADM-2024-1001",
        class: "10",
        section: "A",
        rollNo: "01",
        parentContact: "+91 98765 43220",
        feesStatus: "Paid",
        status: "Active",
        photo: "https://images.unsplash.com/photo-1597223557154-721c1cecc4b0?w=150&h=150&fit=crop",
        email: "alex.j@student.com",
        dob: "2010-05-15",
        gender: "Male",
        fatherName: "Robert Johnson",
        motherName: "Lisa Johnson"
    },
    {
        id: "2",
        name: "Emma Davis",
        admissionNo: "ADM-2024-1002",
        class: "9",
        section: "B",
        rollNo: "12",
        parentContact: "+91 98765 43221",
        feesStatus: "Pending",
        status: "Active",
        photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop",
        email: "emma.d@student.com",
        dob: "2011-08-22",
        gender: "Female",
        fatherName: "Mark Davis",
        motherName: "Sarah Davis"
    },
    {
        id: "3",
        name: "Leo Garcia",
        admissionNo: "ADM-2024-1003",
        class: "11",
        section: "C",
        rollNo: "45",
        parentContact: "+91 98765 43222",
        feesStatus: "Partial",
        status: "Inactive",
        photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
        email: "leo.g@student.com",
        dob: "2009-12-05",
        gender: "Male",
        fatherName: "Carlos Garcia",
        motherName: "Maria Garcia"
    }
];

interface StudentsTableProps {
    onAddStudent?: () => void;
}

export default function StudentsTable({ onAddStudent }: StudentsTableProps) {
    const [students, setStudents] = useState<Student[]>(mockStudents);
    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
    const [profileView, setProfileView] = useState(false);

    const deleteStudent = (id: string) => {
        if (confirm("Are you sure you want to delete this student profile?")) {
            setStudents(students.filter(s => s.id !== id));
        }
    };

    return (
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
            {/* Table Toolbar */}
            <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search by Name, ADM No, or Class..."
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-3 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-sm font-medium transition-colors">
                        <Filter size={16} /> Filters
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-sm font-medium transition-colors">
                        <Download size={16} /> Export
                    </button>
                    <div className="h-6 w-[1px] bg-gray-200 dark:bg-gray-700 mx-1" />
                    <button
                        onClick={onAddStudent}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all shadow-md shadow-blue-500/20 text-sm font-semibold active:scale-95"
                    >
                        <UserPlus size={16} /> Add Student
                    </button>
                </div>
            </div>

            {/* Table Content */}
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50/50 dark:bg-gray-800/50">
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Photo & Name</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">ADM No</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Class & Section</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Roll No</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Parent Contact</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Fees Status</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                        {students.map((student) => (
                            <tr key={student.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3 cursor-pointer" onClick={() => { setSelectedStudent(student); setProfileView(true); }}>
                                        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-100 group-hover:border-blue-200 transition-colors">
                                            <img src={student.photo} alt={student.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm hover:text-blue-600 transition-colors">{student.name}</p>
                                            <p className="text-[10px] text-gray-400 font-mono uppercase tracking-tighter mt-0.5">{student.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm font-medium text-gray-600">{student.admissionNo}</td>
                                <td className="px-6 py-4 text-sm font-semibold text-gray-700">Class {student.class} - {student.section}</td>
                                <td className="px-6 py-4 text-center">
                                    <span className="w-7 h-7 flex items-center justify-center rounded-lg bg-gray-100 text-gray-600 text-[10px] font-bold">
                                        #{student.rollNo}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">{student.parentContact}</td>
                                <td className="px-6 py-4">
                                    <span className={cn(
                                        "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight",
                                        student.feesStatus === "Paid" ? "bg-green-50 text-green-600" :
                                            student.feesStatus === "Pending" ? "bg-red-50 text-red-600" :
                                                "bg-amber-50 text-amber-600"
                                    )}>
                                        {student.feesStatus}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className={cn(
                                        "h-2 w-10 rounded-full relative overflow-hidden bg-gray-100",
                                        student.status === "Active" ? "shadow-[0_0_8px_rgba(34,197,94,0.3)]" : ""
                                    )}>
                                        <div className={cn("h-full transition-all duration-500", student.status === "Active" ? "w-full bg-green-500" : "w-1/3 bg-gray-400")} />
                                    </div>
                                    <span className="text-[10px] text-gray-400 mt-1 block">{student.status}</span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-1.5 opacity-40 group-hover:opacity-100 transition-opacity">
                                        <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all" onClick={() => { setSelectedStudent(student); setProfileView(true); }}>
                                            <Eye size={18} />
                                        </button>
                                        <button className="p-2 text-gray-400 hover:text-amber-500 hover:bg-amber-50 rounded-lg transition-all">
                                            <Edit2 size={18} />
                                        </button>
                                        <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all" onClick={() => deleteStudent(student.id)}>
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination Footer */}
            <div className="p-4 border-t flex items-center justify-between text-xs text-gray-500 font-medium bg-gray-50/30">
                <span>Showing 1 to {students.length} of {students.length} students</span>
                <div className="flex items-center gap-1">
                    <button className="p-1 text-gray-300 cursor-not-allowed"><ChevronLeft size={18} /></button>
                    <button className="w-8 h-8 rounded-lg bg-blue-600 text-white font-bold">1</button>
                    <button className="p-1 text-gray-400 hover:text-blue-600"><ChevronRight size={18} /></button>
                </div>
            </div>

            {/* Modal View */}
            {profileView && selectedStudent && (
                <StudentProfileModal student={selectedStudent} onClose={() => setProfileView(false)} />
            )}
        </div>
    );
}

function StudentProfileModal({ student, onClose }: { student: Student, onClose: () => void }) {
    const [activeTab, setActiveTab] = useState("overview");

    const tabs = [
        { id: "overview", label: "Overview", icon: User },
        { id: "academic", label: "Academic Info", icon: GraduationCap },
        { id: "attendance", label: "Attendance", icon: History },
        { id: "fees", label: "Fees", icon: CreditCard },
        { id: "exams", label: "Exams & Results", icon: TrendingUp },
        { id: "timetable", label: "Timetable", icon: Clock },
        { id: "documents", label: "Documents", icon: FileCheck },
        { id: "leave", label: "Leave Records", icon: FileText },
    ];

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white dark:bg-gray-900 w-full max-w-5xl h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-300">
                {/* Banner Section */}
                <div className="h-32 bg-gradient-to-r from-blue-700 to-blue-500 relative shrink-0">
                    <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 rounded-full text-white backdrop-blur-md transition-all"><XCircle size={24} /></button>
                    <div className="absolute -bottom-16 left-10 flex items-end gap-6">
                        <div className="w-32 h-32 rounded-3xl border-4 border-white dark:border-gray-900 bg-white shadow-xl overflow-hidden">
                            <img src={student.photo} alt={student.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="mb-4">
                            <h2 className="text-3xl font-black text-white drop-shadow-md">{student.name}</h2>
                            <div className="flex gap-2.5 mt-1">
                                <span className="px-2 py-0.5 bg-blue-400/30 text-white text-[10px] font-bold rounded uppercase tracking-widest backdrop-blur-md">{student.admissionNo}</span>
                                <span className="px-2 py-0.5 bg-blue-400/30 text-white text-[10px] font-bold rounded uppercase tracking-widest backdrop-blur-md">Class {student.class}-{student.section}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tab Nav */}
                <div className="mt-20 px-10 border-b overflow-x-auto scrollbar-hide flex gap-8 shrink-0">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={cn(
                                "pb-4 text-xs font-bold uppercase tracking-widest transition-all relative whitespace-nowrap",
                                activeTab === tab.id ? "text-blue-600" : "text-gray-400 hover:text-gray-600"
                            )}
                        >
                            <span className="flex items-center gap-2">
                                <tab.icon size={16} /> {tab.label}
                            </span>
                            {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-t-full shadow-[0_-2px_8px_rgba(37,99,235,0.4)]" />}
                        </button>
                    ))}
                </div>

                {/* Tab Content Area */}
                <div className="flex-1 overflow-y-auto p-10 custom-scrollbar bg-gray-50/30">
                    {activeTab === "overview" && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 animate-in slide-in-from-bottom-4 duration-500">
                            <div className="space-y-6">
                                <SectionHeader title="Personal Information" />
                                <InfoRow label="Date of Birth" value={student.dob} icon={<Calendar size={14} />} />
                                <InfoRow label="Gender" value={student.gender} />
                                <InfoRow label="Blood Group" value="O+ Positive" />
                                <InfoRow label="Aadhaar" value="1234 5678 9012" />
                            </div>
                            <div className="space-y-6">
                                <SectionHeader title="Parent Information" />
                                <InfoRow label="Father's Name" value={student.fatherName} />
                                <InfoRow label="Mother's Name" value={student.motherName} />
                                <InfoRow label="Parent Email" value="parent@email.com" icon={<Mail size={14} />} />
                                <InfoRow label="Home Address" value="123 Street Name, City, State" icon={<MapPin size={14} />} />
                            </div>
                            <div className="space-y-6">
                                <SectionHeader title="Account Status" />
                                <div className="p-4 rounded-2xl bg-white border border-gray-100 shadow-sm">
                                    <div className="flex justify-between items-center mb-4">
                                        <span className="text-xs font-bold text-gray-400">STATUS</span>
                                        <span className="px-2 py-0.5 bg-green-50 text-green-600 text-[10px] font-black rounded-full uppercase">{student.status}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs font-bold text-gray-400">LAST LOGIN</span>
                                        <span className="text-xs font-bold text-gray-700">10 Mins Ago</span>
                                    </div>
                                </div>
                                <button className="w-full py-3 bg-gray-900 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:opacity-90 shadow-lg active:scale-95 transition-all">Reset Password</button>
                            </div>
                        </div>
                    )}

                    {activeTab === "academic" && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-bottom-4 duration-500">
                            <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><GraduationCap size={24} /></div>
                                    <div>
                                        <p className="text-[10px] font-bold text-gray-400 uppercase">Current Class</p>
                                        <h4 className="text-xl font-black">Grade {student.class}-Section {student.section}</h4>
                                    </div>
                                </div>
                                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition-all shadow-md active:scale-95">Promote Student</button>
                            </div>
                            <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
                                <SectionHeader title="Class History" />
                                <div className="mt-4 space-y-4">
                                    {["2023 - Grade 9A - 94%", "2022 - Grade 8C - 88%", "2021 - Grade 7B - 91%"].map((item, i) => (
                                        <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                                            <span className="text-sm font-semibold text-gray-700">{item.split(' - ')[0]}</span>
                                            <span className="text-sm font-bold text-blue-600">{item.split(' - ')[1]}</span>
                                            <span className="text-sm font-black text-green-600">{item.split(' - ')[2]}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "attendance" && (
                        <div className="animate-in slide-in-from-bottom-4 duration-500 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <MetricCard label="Total Classes" value="184" color="blue" />
                                <MetricCard label="Classes Attended" value="172" color="green" />
                                <MetricCard label="Current Percentage" value="93.5%" color="purple" icon={<TrendingUp size={16} />} />
                            </div>
                            <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
                                <SectionHeader title="Daily Attendance Grid (Last 30 Days)" />
                                <div className="mt-6 grid grid-cols-10 gap-2">
                                    {Array.from({ length: 30 }).map((_, i) => (
                                        <div key={i} title={`Day ${i + 1}`} className={cn(
                                            "h-8 rounded-md transition-all cursor-help",
                                            i === 5 || i === 22 ? "bg-red-500/20 border border-red-500/30" :
                                                i > 25 ? "bg-gray-100" : "bg-green-500/20 border border-green-500/30"
                                        )} />
                                    ))}
                                </div>
                                <div className="mt-4 flex gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                    <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 bg-green-500/40 rounded-sm" /> Present</span>
                                    <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 bg-red-500/40 rounded-sm" /> Absent</span>
                                    <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 bg-gray-200 rounded-sm" /> Pending</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "fees" && (
                        <div className="animate-in slide-in-from-bottom-4 duration-500 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <MetricCard label="Total Fee" value="₹ 45,000" color="blue" />
                                <MetricCard label="Total Paid" value="₹ 30,000" color="green" />
                                <MetricCard label="Remaining" value="₹ 15,000" color="red" />
                            </div>
                            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                                <div className="p-4 bg-gray-50 flex items-center justify-between">
                                    <SectionHeader title="Payment History" />
                                    <button className="text-[10px] font-black uppercase text-blue-600 hover:underline">Download All Receipts</button>
                                </div>
                                <table className="w-full text-left">
                                    <thead className="text-[10px] font-bold text-gray-400 bg-gray-50/30 uppercase tracking-wider">
                                        <tr>
                                            <th className="px-6 py-4">Receipt ID</th>
                                            <th className="px-6 py-4">Date</th>
                                            <th className="px-6 py-4">Type</th>
                                            <th className="px-6 py-4">Amount</th>
                                            <th className="px-6 py-4 text-right">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50 uppercase text-[11px] font-semibold text-gray-700">
                                        {[
                                            { id: 'RCP-8801', date: 'Jan 15, 2024', type: 'Tuition Fee', amt: '₹ 15,000', status: 'PAID' },
                                            { id: 'RCP-7721', date: 'Oct 10, 2023', type: 'Bus Fee', amt: '₹ 5,000', status: 'PAID' },
                                            { id: 'RCP-6651', date: 'Sep 05, 2023', type: 'Admission Fee', amt: '₹ 10,000', status: 'PAID' }
                                        ].map((item, i) => (
                                            <tr key={i} className="hover:bg-gray-50/50">
                                                <td className="px-6 py-4 font-mono">{item.id}</td>
                                                <td className="px-6 py-4">{item.date}</td>
                                                <td className="px-6 py-4">{item.type}</td>
                                                <td className="px-6 py-4 font-black">{item.amt}</td>
                                                <td className="px-6 py-4 text-right"><span className="px-2 py-0.5 bg-green-50 text-green-600 rounded-full font-black">{item.status}</span></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {activeTab === "exams" && (
                        <div className="animate-in slide-in-from-bottom-4 duration-500 space-y-6">
                            <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-100 text-center">
                                <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 font-black text-2xl tracking-tighter shadow-inner">A+</div>
                                <h4 className="text-lg font-black text-gray-900 mb-1">Semester 1 Results (94.2%)</h4>
                                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest italic">Performance Trend: Improving 🚀</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {['Mathematics', 'Physics', 'English', 'Computer Science'].map((subject, i) => (
                                    <div key={i} className="p-4 rounded-xl border border-gray-100 bg-white flex items-center justify-between group hover:border-blue-200 transition-all">
                                        <span className="text-sm font-bold text-gray-700 uppercase tracking-tight">{subject}</span>
                                        <div className="flex items-center gap-4">
                                            <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                                                <div className="h-full bg-blue-500" style={{ width: i === 0 ? '98%' : '85%' }} />
                                            </div>
                                            <span className="text-xs font-black text-gray-900">{i === 0 ? '98' : '85'}/100</span>
                                            <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-black rounded uppercase">A+</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full py-4 border-2 border-dashed border-gray-200 rounded-2xl text-[10px] font-black uppercase tracking-widest text-gray-400 hover:border-blue-300 hover:text-blue-600 transition-all flex items-center justify-center gap-2">
                                <Download size={14} /> Download Grade Sheet (PDF)
                            </button>
                        </div>
                    )}

                    {/* Other tabs can be added similarly */}
                </div>
            </div>
        </div>
    );
}

function SectionHeader({ title }: { title: string }) {
    return <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 mb-2">{title}</h5>;
}

function InfoRow({ label, value, icon }: { label: string, value: string, icon?: React.ReactNode }) {
    return (
        <div className="space-y-1">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{label}</p>
            <div className="flex items-center gap-2">
                {icon && <span className="text-blue-500">{icon}</span>}
                <span className="text-sm font-bold text-gray-700">{value}</span>
            </div>
        </div>
    );
}

function MetricCard({ label, value, color, icon }: { label: string, value: string, color: 'blue' | 'green' | 'red' | 'purple', icon?: React.ReactNode }) {
    const styles = {
        blue: "bg-blue-50/50 border-blue-100 text-blue-600 shadow-blue-500/5",
        green: "bg-green-50/50 border-green-100 text-green-600 shadow-green-500/5",
        red: "bg-red-50/50 border-red-100 text-red-600 shadow-red-500/5",
        purple: "bg-purple-50/50 border-purple-100 text-purple-600 shadow-purple-500/5"
    };

    return (
        <div className={cn("p-6 rounded-2xl border shadow-sm group hover:scale-[1.02] transition-all", styles[color])}>
            <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">{label}</span>
                {icon}
            </div>
            <p className="text-2xl font-black tracking-tight">{value}</p>
        </div>
    );
}
