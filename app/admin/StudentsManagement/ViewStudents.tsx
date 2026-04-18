"use client";

import React, { useState } from "react";
import { 
  X,
  User,
  GraduationCap,
  History,
  CreditCard,
  TrendingUp,
  Clock,
  FileCheck,
  FileText,
  Calendar,
  Mail,
  MapPin,
  TrendingUp as TrendingIcon,
  Download,
  ShieldCheck,
  Phone,
  Droplet,
  Smartphone,
  Fingerprint,
  Award,
  Zap,
  MoreHorizontal,
  Layers,
  ChevronRight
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

interface ViewStudentsProps {
  student: Student;
  onClose: () => void;
}

export default function ViewStudents({ student, onClose }: ViewStudentsProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview", icon: User },
    { id: "academic", label: "Academic", icon: GraduationCap },
    { id: "attendance", label: "Attendance", icon: History },
    { id: "fees", label: "Fees", icon: CreditCard },
    { id: "exams", label: "Exams", icon: TrendingUp },
    { id: "timetable", label: "Schedule", icon: Clock },
    { id: "documents", label: "Docs", icon: FileCheck },
  ];

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-slate-50 dark:bg-slate-950 w-full max-w-6xl h-[92vh] rounded-[2rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] flex flex-col overflow-hidden animate-in zoom-in-95 duration-500 border border-white/20">
        
        {/* Header/Banner Section */}
        <div className="relative h-56 bg-gradient-to-br from-indigo-700 via-blue-600 to-emerald-500 shrink-0 overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-[-10%] left-[-5%] w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-[-20%] right-[-10%] w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl" />
          
          <button 
            onClick={onClose} 
            className="absolute top-6 right-6 p-2.5 bg-white/10 hover:bg-white/20 rounded-xl text-white backdrop-blur-xl transition-all border border-white/20 active:scale-90"
          >
            <X size={20} />
          </button>

          <div className="absolute bottom-0 left-0 right-0 p-8 pt-0 flex flex-col md:flex-row items-end gap-6 bg-gradient-to-t from-slate-900/40 to-transparent">
            {/* Profile Avatar */}
            <div className="relative group">
              <div className="w-40 h-40 rounded-[2.5rem] border-[6px] border-slate-50 dark:border-slate-950 bg-white shadow-2xl overflow-hidden transform group-hover:scale-[1.02] transition-transform duration-500">
                <img src={student.photo} alt={student.name} className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-emerald-500 rounded-2xl border-4 border-slate-50 dark:border-slate-950 flex items-center justify-center text-white shadow-lg">
                <Award size={20} />
              </div>
            </div>

            <div className="mb-2 flex-col space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-4xl font-black text-white tracking-tight drop-shadow-sm">{student.name}</h2>
                <span className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border backdrop-blur-md",
                  student.status === "Active" ? "bg-emerald-500/20 text-emerald-100 border-emerald-500/30" : "bg-rose-500/20 text-rose-100 border-rose-500/30"
                )}>
                  {student.status}
                </span>
              </div>
              
              <div className="flex flex-wrap gap-4">
                 <BadgeItem icon={<Smartphone size={14} />} text={student.admissionNo} color="white" />
                 <BadgeItem icon={<Layers size={14} />} text={`Class ${student.class}-${student.section}`} color="white" />
                 <BadgeItem icon={<Fingerprint size={14} />} text={`Roll #${student.rollNo}`} color="white" />
              </div>
            </div>

            <div className="ml-auto hidden lg:flex gap-3 mb-2">
               <button className="px-5 py-2.5 bg-white text-slate-900 rounded-2xl font-bold text-sm shadow-xl hover:bg-slate-50 transition-all flex items-center gap-2 active:scale-95">
                 <TrendingUp size={16} /> Performance
               </button>
               <button className="p-2.5 bg-white/10 text-white rounded-2xl backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all">
                 <MoreHorizontal size={20} />
               </button>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="px-8 mt-1 border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm sticky top-0 z-20 overflow-x-auto scrollbar-hide">
          <div className="flex gap-2">
            {tabs.map(tab => (
              <button 
                key={tab.id} 
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "px-6 py-5 text-xs font-black uppercase tracking-widest transition-all relative flex items-center gap-2",
                  activeTab === tab.id ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                )}
              >
                <tab.icon size={18} className={cn("transition-transform", activeTab === tab.id && "scale-110")} />
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 rounded-t-full bg-indigo-600 shadow-[0_0_12px_rgba(79,70,229,0.5)]" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.03),transparent)]">
          
          <div className="max-w-5xl mx-auto space-y-10">
            {activeTab === "overview" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
                {/* Information Cards */}
                <GlassCard title="Personal Details" icon={<User className="text-indigo-500" size={20} />}>
                   <div className="grid grid-cols-2 gap-y-6">
                      <Detail label="Full Name" value={student.name} />
                      <Detail label="Date of Birth" value={student.dob} icon={<Calendar size={12} />} />
                      <Detail label="Gender" value={student.gender} />
                      <Detail label="Blood Group" value="O+ Pos" icon={<Droplet size={12} className="text-rose-500" />} />
                      <div className="col-span-2">
                        <Detail label="Nationality" value="Indian" />
                      </div>
                   </div>
                </GlassCard>

                <GlassCard title="Family & Contact" icon={<ShieldCheck className="text-emerald-500" size={20} />}>
                   <div className="space-y-6">
                      <div className="flex items-center gap-4 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                        <div className="w-10 h-10 rounded-xl bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-500">F</div>
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase">Father</p>
                          <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{student.fatherName}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                        <div className="w-10 h-10 rounded-xl bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-500">M</div>
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase">Mother</p>
                          <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{student.motherName}</p>
                        </div>
                      </div>
                      <Detail label="Primary Contact" value={student.parentContact} icon={<Phone size={12} />} />
                      <Detail label="Email Address" value={student.email} icon={<Mail size={12} />} />
                   </div>
                </GlassCard>

                <div className="flex flex-col gap-6">
                   <div className="p-8 rounded-[2rem] bg-slate-900 text-white shadow-2xl relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform duration-700">
                        <Zap size={80} />
                      </div>
                      <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 text-indigo-400">Security & Access</h4>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center py-2 border-b border-white/5">
                           <span className="text-xs font-medium text-slate-400">Account Role</span>
                           <span className="text-xs font-bold text-white">STUDENT</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b border-white/5">
                           <span className="text-xs font-medium text-slate-400">Login Access</span>
                           <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 text-[10px] font-black rounded border border-emerald-500/20 uppercase tracking-tighter">Enabled</span>
                        </div>
                      </div>
                      <button className="w-full mt-8 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-xl active:scale-95">Reset Password</button>
                   </div>

                   <div className="p-6 rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between group">
                      <div className="flex items-center gap-4">
                         <div className="w-12 h-12 bg-rose-50 dark:bg-rose-500/10 text-rose-500 rounded-2xl flex items-center justify-center transition-transform group-hover:rotate-12">
                           <MapPin size={24} />
                         </div>
                         <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Transport</p>
                            <p className="text-sm font-bold text-slate-700 dark:text-slate-200">Bus Route #12-A</p>
                         </div>
                      </div>
                      <ChevronRight size={20} className="text-slate-300" />
                   </div>
                </div>
              </div>
            )}

            {activeTab === "academic" && (
              <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="p-10 rounded-[2.5rem] bg-indigo-600 text-white shadow-2xl relative overflow-hidden group">
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-1000" />
                    <div className="relative z-10 flex flex-col h-full justify-between">
                      <div>
                         <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-2">Current Class Placement</p>
                         <h3 className="text-5xl font-black italic tracking-tighter">Grade {student.class}</h3>
                         <p className="text-2xl font-bold mt-1 opacity-90">Section {student.section}</p>
                      </div>
                      <div className="mt-12 flex items-center justify-between">
                         <div className="flex -space-x-3">
                            {Array.from({ length: 4 }).map((_, i) => (
                              <div key={i} className="w-10 h-10 rounded-full border-4 border-indigo-600 bg-indigo-400 flex items-center justify-center overflow-hidden">
                                <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="classmate" />
                              </div>
                            ))}
                            <div className="w-10 h-10 rounded-full border-4 border-indigo-600 bg-indigo-800 flex items-center justify-center text-[10px] font-bold">+28</div>
                         </div>
                         <button className="px-6 py-3 bg-white text-indigo-600 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl active:scale-95 transition-all">Promote Next</button>
                      </div>
                    </div>
                  </div>

                  <div className="p-10 rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm">
                    <SectionHeader title="Academic Progression" />
                    <div className="mt-8 space-y-8">
                       {['Class 9-A (2023)', 'Class 8-C (2022)', 'Class 7-B (2021)'].map((year, i) => (
                         <div key={i} className="flex items-center gap-6 group">
                            <div className="relative flex flex-col items-center">
                               <div className={cn("w-4 h-4 rounded-full border-4 border-white dark:border-slate-900", i === 0 ? "bg-indigo-600 shadow-[0_0_10px_rgba(79,70,229,0.5)]" : "bg-slate-200")} />
                               {i < 2 && <div className="w-0.5 h-12 bg-slate-100 dark:bg-slate-800" />}
                            </div>
                            <div className="flex-1 pb-4">
                               <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl group-hover:translate-x-2 transition-transform">
                                  <span className="text-sm font-bold text-slate-700 dark:text-slate-200 uppercase tracking-tight">{year}</span>
                                  <span className="text-sm font-black text-emerald-500">{95 - i*4}% Mark</span>
                               </div>
                            </div>
                         </div>
                       ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "attendance" && (
              <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 space-y-8">
                 <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <StatBox label="Year Avg" value="94%" color="indigo" />
                    <StatBox label="Total Days" value="184" color="blue" />
                    <StatBox label="Present" value="172" color="emerald" />
                    <StatBox label="Absent" value="12" color="rose" />
                 </div>
                 
                 <div className="p-10 rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm">
                    <div className="flex items-center justify-between mb-10">
                       <div>
                         <h4 className="text-lg font-black text-slate-900 dark:text-white uppercase tracking-tighter">Attendance Consistency</h4>
                         <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Last 90 School Days Chart</p>
                       </div>
                       <div className="flex gap-2">
                          <span className="flex items-center gap-1.5 text-[10px] font-black text-emerald-500 uppercase tracking-tighter"><div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]" /> Present</span>
                          <span className="flex items-center gap-1.5 text-[10px] font-black text-rose-500 uppercase tracking-tighter ml-4"><div className="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)]" /> Absent</span>
                       </div>
                    </div>
                    
                    <div className="grid grid-cols-10 md:grid-cols-15 lg:grid-cols-30 gap-1.5">
                       {Array.from({ length: 90 }).map((_, i) => (
                         <div key={i} className={cn(
                           "h-10 rounded-lg transition-all duration-300 hover:scale-125 cursor-pointer",
                           i % 15 === 0 ? "bg-rose-500/20 border border-rose-500/30" : 
                           i > 80 ? "bg-slate-100 dark:bg-slate-800" : "bg-emerald-500/20 border border-emerald-500/30"
                         )} />
                       ))}
                    </div>
                 </div>
              </div>
            )}

            {activeTab === "exams" && (
              <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 space-y-8">
                 <div className="p-10 rounded-[3rem] bg-gradient-to-br from-indigo-900 to-indigo-950 text-white shadow-3xl text-center relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
                    <div className="relative z-10">
                       <p className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-400 mb-6">Overall Academic Standing</p>
                       <div className="w-32 h-32 bg-white/5 backdrop-blur-3xl rounded-[2.5rem] border border-white/10 flex items-center justify-center mx-auto mb-6 shadow-2xl group-hover:scale-110 transition-transform duration-700">
                          <span className="text-6xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-indigo-100 to-indigo-400">A+</span>
                       </div>
                       <h3 className="text-4xl font-black tracking-tight mb-2">Top 5% Tier</h3>
                       <p className="max-w-md mx-auto text-sm text-indigo-300 font-medium italic">"Exhibits exceptional analytical skills and a deep understanding of core scientific methodologies."</p>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {['Advanced Math', 'Quantum Physics', 'Computational logic', 'English Literature'].map((subject, i) => (
                     <div key={i} className="p-8 rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col gap-6 group hover:border-indigo-200 transition-all">
                        <div className="flex items-center justify-between">
                           <h5 className="font-black text-slate-800 dark:text-slate-100 uppercase tracking-tighter text-lg">{subject}</h5>
                           <span className="px-3 py-1 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-black rounded-lg uppercase tracking-widest border border-indigo-100 dark:border-indigo-500/20">Sem-1 Final</span>
                        </div>
                        <div className="space-y-3">
                           <div className="flex justify-between text-[11px] font-black text-slate-400 uppercase tracking-widest">
                              <span>Mastery Level</span>
                              <span className="text-indigo-600">{i === 0 ? '98%' : '92%'}</span>
                           </div>
                           <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-1 shadow-inner">
                              <div className="h-full bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full transition-all duration-1000 group-hover:shadow-[0_0_12px_rgba(99,102,241,0.5)]" style={{ width: i === 0 ? '98%' : '92%' }} />
                           </div>
                        </div>
                     </div>
                   ))}
                 </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(100, 116, 139, 0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(79, 70, 229, 0.4);
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return <h5 className="text-[11px] font-black uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400 mb-6 flex items-center gap-3">
    <div className="w-8 h-px bg-indigo-200 dark:bg-indigo-800" /> {title}
  </h5>;
}

function BadgeItem({ icon, text, color }: { icon: React.ReactNode, text: string, color: string }) {
  return (
    <div className={cn(
      "flex items-center gap-2 px-3 py-1.5 rounded-2xl backdrop-blur-md border animate-in fade-in slide-in-from-left-2 transition-all hover:scale-105 duration-300",
      color === "white" ? "bg-white/10 text-white border-white/20" : "bg-slate-100 text-slate-700 border-slate-200"
    )}>
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-widest">{text}</span>
    </div>
  );
}

function Detail({ label, value, icon }: { label: string, value: string, icon?: React.ReactNode }) {
  return (
    <div className="space-y-1 group">
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
      <div className="flex items-center gap-2">
        {icon && <span className="p-1 rounded-md bg-slate-50 dark:bg-slate-800 text-indigo-500 group-hover:scale-110 transition-transform">{icon}</span>}
        <span className="text-sm font-bold text-slate-700 dark:text-slate-200 group-hover:text-indigo-600 transition-colors">{value}</span>
      </div>
    </div>
  );
}

function GlassCard({ title, icon, children }: { title: string, icon: React.ReactNode, children: React.ReactNode }) {
  return (
    <div className="p-8 rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col group">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl group-hover:rotate-6 transition-transform">{icon}</div>
        <h4 className="text-[11px] font-black text-slate-900 dark:text-white uppercase tracking-widest">{title}</h4>
      </div>
      <div className="flex-1 italic font-medium">
        {children}
      </div>
    </div>
  );
}

function StatBox({ label, value, color }: { label: string, value: string, color: 'indigo' | 'blue' | 'emerald' | 'rose' }) {
  const styles = {
    indigo: "from-indigo-500 to-indigo-600 shadow-indigo-500/20",
    blue: "from-blue-500 to-blue-600 shadow-blue-500/20",
    emerald: "from-emerald-500 to-emerald-600 shadow-emerald-500/20",
    rose: "from-rose-500 to-rose-600 shadow-rose-500/20"
  };

  return (
    <div className={cn(
      "p-6 rounded-[2rem] bg-gradient-to-br text-white shadow-lg transform hover:scale-[1.05] transition-all duration-300",
      styles[color]
    )}>
      <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-2">{label}</p>
      <p className="text-3xl font-black italic tracking-tighter">{value}</p>
    </div>
  );
}
