"use client";

import React, { useState } from "react";
import StudentsTable from "../StudentsManagement/StudentsTable";
import AddStudents from "../StudentsManagement/AddStudents";

export default function StudentsPage() {
  const [showAddStudent, setShowAddStudent] = useState(false);

  return (
    <div className="max-w-[1600px] mx-auto space-y-4 animate-in fade-in duration-500">
      {/* Main Content Area */}
      <div className="space-y-4 pt-4">
        <StudentsTable onAddStudent={() => setShowAddStudent(true)} />
      </div>

      {/* Add Student Modal */}
      {showAddStudent && (
        <AddStudents 
          onClose={() => setShowAddStudent(false)} 
          onSuccess={() => {
            console.log("Student enrolled successfully!");
          }}
        />
      )}
    </div>
  );
}

