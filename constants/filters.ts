export type FilterType = "text" | "select" | "date" | "date-range" | "boolean";

export interface FilterField {
  id: string;
  label: string;
  type: FilterType;
  placeholder?: string;
  options?: { label: string; value: string | number }[];
}

export interface ModuleFilters {
  [key: string]: FilterField[];
}

export const ADMIN_FILTERS: ModuleFilters = {
  students: [
    { id: "search", label: "Search Student", type: "text", placeholder: "Name, Roll No, or ID..." },
    { 
      id: "grade", 
      label: "Grade", 
      type: "select", 
      options: [
        { label: "Grade 1", value: "1" },
        { label: "Grade 2", value: "2" },
        { label: "Grade 3", value: "3" },
        { label: "Grade 10", value: "10" },
        { label: "Grade 11", value: "11" },
        { label: "Grade 12", value: "12" },
      ] 
    },
    { 
      id: "section", 
      label: "Section", 
      type: "select", 
      options: [
        { label: "Section A", value: "A" },
        { label: "Section B", value: "B" },
        { label: "Section C", value: "C" },
      ] 
    },
    { 
      id: "status", 
      label: "Status", 
      type: "select", 
      options: [
        { label: "Active", value: "active" },
        { label: "Inactive", value: "inactive" },
        { label: "Suspended", value: "suspended" },
      ] 
    },
  ],
  teachers: [
    { id: "search", label: "Search Teacher", type: "text", placeholder: "Name or Teacher ID..." },
    { 
      id: "department", 
      label: "Department", 
      type: "select", 
      options: [
        { label: "Mathematics", value: "math" },
        { label: "Science", value: "science" },
        { label: "English", value: "english" },
        { label: "Humanities", value: "humanities" },
      ] 
    },
    { id: "status", label: "Status", type: "select", options: [{ label: "Active", value: "active" }, { label: "Leave", value: "leave" }] },
  ],
  attendance: [
    { id: "date", label: "Date", type: "date" },
    { id: "grade", label: "Grade", type: "select", options: [{ label: "Grade 1", value: "1" }, { label: "Grade 2", value: "2" }] },
    { id: "section", label: "Section", type: "select", options: [{ label: "A", value: "A" }, { label: "B", value: "B" }] },
    { id: "status", label: "Status", type: "select", options: [{ label: "Present", value: "present" }, { label: "Absent", value: "absent" }] },
  ],
  fees: [
    { id: "search", label: "Student name", type: "text", placeholder: "Search student..." },
    { id: "month", label: "Month", type: "select", options: [{ label: "January", value: "1" }, { label: "February", value: "2" }] },
    { id: "status", label: "Payment Status", type: "select", options: [{ label: "Paid", value: "paid" }, { label: "Pending", value: "pending" }] },
  ],
  exams: [
    { id: "exam_type", label: "Exam Type", type: "select", options: [{ label: "Midterm", value: "mid" }, { label: "Final", value: "final" }] },
    { id: "subject", label: "Subject", type: "select", options: [{ label: "Math", value: "math" }, { label: "Science", value: "science" }] },
    { id: "class", label: "Class", type: "select", options: [{ label: "Grade 10", value: "10" }] },
  ],
  leave: [
    { id: "user_type", label: "User Type", type: "select", options: [{ label: "Teacher", value: "teacher" }, { label: "Student", value: "student" }] },
    { id: "status", label: "Leave Status", type: "select", options: [{ label: "Approved", value: "approved" }, { label: "Pending", value: "pending" }, { label: "Rejected", value: "rejected" }] },
  ],
  announcements: [
    { id: "target", label: "Target Audience", type: "select", options: [{ label: "All", value: "all" }, { label: "Teachers", value: "teachers" }, { label: "Students", value: "students" }] },
    { id: "date_range", label: "Date Range", type: "date-range" },
  ],
  timetable: [
    { id: "grade", label: "Grade", type: "select", options: [{ label: "Grade 10", value: "10" }] },
    { id: "section", label: "Section", type: "select", options: [{ label: "A", value: "A" }] },
    { id: "teacher", label: "Teacher", type: "select", options: [{ label: "Dr. Smith", value: "smith" }] },
  ],
  calendar: [
    { id: "event_type", label: "Event Type", type: "select", options: [{ label: "Holiday", value: "holiday" }, { label: "Exam", value: "exam" }, { label: "Event", value: "event" }] },
    { id: "month", label: "Month", type: "select", options: [{ label: "April", value: "4" }] },
  ],
  reports: [
    { id: "report_type", label: "Report Type", type: "select", options: [{ label: "Attendance Report", value: "attendance" }, { label: "Academic Report", value: "academic" }, { label: "Fee Report", value: "fee" }] },
    { id: "period", label: "Time Period", type: "select", options: [{ label: "Quarterly", value: "q" }, { label: "Annually", value: "a" }] },
  ],
  settings: [
    { id: "category", label: "Category", type: "select", options: [{ label: "General", value: "general" }, { label: "Notifications", value: "notif" }, { label: "Backup", value: "backup" }] },
  ]
};
