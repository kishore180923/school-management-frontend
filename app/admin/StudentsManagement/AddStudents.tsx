"use client";

import React, { useState } from "react";
import {
    User,
    BookOpen,
    Users,
    ShieldCheck,
    Wallet,
    HeartPulse,
    Camera,
    Plus,
    X,
    CheckCircle2,
    Calendar,
    Mail,
    Phone,
    MapPin,
    IdCard,
    Layers,
    ChevronRight,
    ChevronLeft,
    Building2,
    Lock
} from "lucide-react";
import { cn } from "@/lib/utils";

interface AddStudentsProps {
    onClose: () => void;
    onSuccess: () => void;
}

const steps = [
    { id: "basic", title: "Basic Information", icon: User },
    { id: "academic", title: "Academic Details", icon: BookOpen },
    { id: "parents", title: "Parent Details", icon: Users },
    { id: "account", title: "Account & Contact", icon: Lock },
    { id: "fees", title: "Fees & Medical", icon: Wallet },
];

export default function AddStudents({ onClose, onSuccess }: AddStudentsProps) {
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState({
        // Basic Info
        fullName: "",
        gender: "",
        dob: "",
        bloodGroup: "",
        aadhaarNumber: "",
        profilePhoto: null as File | null,

        // Academic Details
        admissionNumber: `ADM-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
        admissionDate: new Date().toISOString().split('T')[0],
        class: "",
        section: "",
        rollNumber: "",
        previousSchool: "",

        // Parent Details
        fatherName: "",
        motherName: "",
        parentPhone: "",
        parentEmail: "",
        occupation: "",
        parentAddress: "",

        // Account & Contact
        studentPhone: "",
        studentEmail: "",
        studentAddress: "",
        username: "",
        password: Math.random().toString(36).slice(-10),
        status: "Active",

        // Fees & Medical
        feeStructure: "",
        discount: "0",
        scholarship: "",
        allergies: "",
        medicalConditions: "",
    });

    const [photoPreview, setPhotoPreview] = useState<string | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Auto-update username if it's the account step and email is changed
        if (name === "parentEmail" && !formData.username) {
            setFormData(prev => ({ ...prev, username: value }));
        }
    };

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFormData(prev => ({ ...prev, profilePhoto: file }));
            const reader = new FileReader();
            reader.onloadend = () => setPhotoPreview(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Submitting Student Data:", formData);
        setTimeout(() => {
            onSuccess();
            onClose();
        }, 1000);
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 0: // Basic Info
                return (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                        <div className="flex flex-col items-center justify-center mb-6">
                            <div className="relative group">
                                <div className="w-24 h-24 rounded-full bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden">
                                    {photoPreview ? (
                                        <img src={photoPreview} alt="Preview" className="w-full h-full object-cover" />
                                    ) : <Camera className="w-8 h-8 text-gray-400" />}
                                </div>
                                <input type="file" accept="image/*" onChange={handlePhotoChange} className="absolute inset-0 opacity-0 cursor-pointer" />
                                <div className="absolute -bottom-1 -right-1 bg-blue-600 text-white p-1.5 rounded-full shadow-lg group-hover:scale-110 transition-transform">
                                    <Plus size={14} />
                                </div>
                            </div>
                            <p className="text-xs text-gray-500 mt-2">Upload Student Photo</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Full Name</label>
                                <input id="student-fullname" name="fullName" value={formData.fullName} onChange={handleInputChange} className="input-field" placeholder="Jane Smith" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Gender</label>
                                <select name="gender" value={formData.gender} onChange={handleInputChange} className="input-field">
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Date of Birth</label>
                                <input type="date" name="dob" value={formData.dob} onChange={handleInputChange} className="input-field" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Blood Group</label>
                                <select name="bloodGroup" value={formData.bloodGroup} onChange={handleInputChange} className="input-field">
                                    <option value="">Select Blood Group</option>
                                    {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(bg => <option key={bg} value={bg}>{bg}</option>)}
                                </select>
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-sm font-medium text-gray-700">Aadhaar Number (Optional)</label>
                                <input name="aadhaarNumber" value={formData.aadhaarNumber} onChange={handleInputChange} className="input-field" placeholder="1234 5678 9012" />
                            </div>
                        </div>
                    </div>
                );

            case 1: // Academic Details
                return (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Admission Number</label>
                                <input name="admissionNumber" value={formData.admissionNumber} onChange={handleInputChange} className="input-field bg-gray-50" readOnly />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Admission Date</label>
                                <input type="date" name="admissionDate" value={formData.admissionDate} onChange={handleInputChange} className="input-field" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Class</label>
                                <select name="class" value={formData.class} onChange={handleInputChange} className="input-field">
                                    <option value="">Select Class</option>
                                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(c => <option key={c} value={c}>Class {c}</option>)}
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Section</label>
                                <select name="section" value={formData.section} onChange={handleInputChange} className="input-field">
                                    <option value="">Select Section</option>
                                    {["A", "B", "C", "D"].map(s => <option key={s} value={s}>Section {s}</option>)}
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Roll Number</label>
                                <input name="rollNumber" value={formData.rollNumber} onChange={handleInputChange} className="input-field" placeholder="e.g. 24" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Previous School (Optional)</label>
                                <input name="previousSchool" value={formData.previousSchool} onChange={handleInputChange} className="input-field" placeholder="School Name" />
                            </div>
                        </div>
                    </div>
                );

            case 2: // Parent Details
                return (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                        <div className="bg-blue-50/50 p-4 rounded-lg text-blue-800 text-xs font-semibold mb-4 border border-blue-100 italic">
                            Note: This information will be used to create the parent's login account.
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Father's Name</label>
                                <input name="fatherName" value={formData.fatherName} onChange={handleInputChange} className="input-field" placeholder="Father's Full Name" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Mother's Name</label>
                                <input name="motherName" value={formData.motherName} onChange={handleInputChange} className="input-field" placeholder="Mother's Full Name" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Parent Phone Number</label>
                                <input name="parentPhone" value={formData.parentPhone} onChange={handleInputChange} className="input-field" placeholder="+91 90000 00000" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Parent Email</label>
                                <input type="email" name="parentEmail" value={formData.parentEmail} onChange={handleInputChange} className="input-field" placeholder="parent@email.com" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Occupation</label>
                                <input name="occupation" value={formData.occupation} onChange={handleInputChange} className="input-field" placeholder="e.g. Business, Service" />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-sm font-medium text-gray-700">Permanent Address</label>
                                <textarea name="parentAddress" value={formData.parentAddress} onChange={handleInputChange} rows={2} className="input-field" placeholder="House No, Area, City, Pin" />
                            </div>
                        </div>
                    </div>
                );

            case 3: // Account & Contact
                return (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Student Phone (Optional)</label>
                                <input name="studentPhone" value={formData.studentPhone} onChange={handleInputChange} className="input-field" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Student Email (Optional)</label>
                                <input name="studentEmail" value={formData.studentEmail} onChange={handleInputChange} className="input-field" />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <hr className="my-2 border-gray-100" />
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Login Credentials</p>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Username (Parent Email)</label>
                                <input name="username" value={formData.username} className="input-field bg-gray-50" readOnly />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Password</label>
                                <input name="password" value={formData.password} onChange={handleInputChange} className="input-field font-mono" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Account Status</label>
                                <select name="status" value={formData.status} onChange={handleInputChange} className="input-field">
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                </select>
                            </div>
                        </div>
                    </div>
                );

            case 4: // Fees & Medical
                return (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Fee Structure</label>
                                <select name="feeStructure" value={formData.feeStructure} onChange={handleInputChange} className="input-field">
                                    <option value="">Select Plane</option>
                                    <option value="Regular">Regular Yearly</option>
                                    <option value="Monthly">Monthly Cycle</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Scholarship / Discount (%)</label>
                                <input type="number" name="discount" value={formData.discount} onChange={handleInputChange} className="input-field" />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <h4 className="flex items-center gap-2 text-sm font-bold text-red-600 border-b pb-2 mt-4"><HeartPulse size={18} /> Medical Information</h4>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Allergies (if any)</label>
                                <input name="allergies" value={formData.allergies} onChange={handleInputChange} className="input-field" placeholder="e.g. Peanuts, Dust" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Medical Conditions</label>
                                <input name="medicalConditions" value={formData.medicalConditions} onChange={handleInputChange} className="input-field" placeholder="e.g. Asthma" />
                            </div>
                        </div>
                    </div>
                );
            default: return null;
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-end bg-black/40 backdrop-blur-sm">
            <div className="w-full max-w-2xl h-full bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-500">
                <div className="p-6 border-b flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Enroll New Student</h2>
                        <p className="text-sm text-gray-500">Complete the admission process by filling all steps.</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-400 transition-colors"><X size={24} /></button>
                </div>

                <div className="px-6 py-4 bg-gray-50 border-b overflow-x-auto">
                    <div className="flex items-center justify-between min-w-[500px]">
                        {steps.map((step, index) => (
                            <React.Fragment key={step.id}>
                                <div className={cn("flex flex-col items-center gap-1.5", index <= currentStep ? "text-blue-600" : "text-gray-400")}>
                                    <div className={cn("w-10 h-10 rounded-full flex items-center justify-center border-2",
                                        index < currentStep ? "bg-blue-600 border-blue-600 text-white" :
                                            index === currentStep ? "border-blue-600 bg-blue-50" : "border-gray-200 bg-white"
                                    )}>
                                        {index < currentStep ? <CheckCircle2 size={20} /> : <step.icon size={20} />}
                                    </div>
                                    <span className="text-[10px] font-bold uppercase">{step.title.split(' ')[0]}</span>
                                </div>
                                {index < steps.length - 1 && <div className={cn("flex-1 h-0.5 max-w-[40px] mb-6", index < currentStep ? "bg-blue-600" : "bg-gray-200")} />}
                            </React.Fragment>
                        ))}
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                    {renderStepContent()}
                </form>

                <div className="p-6 border-t bg-gray-50 flex items-center justify-between">
                    <button type="button" onClick={prevStep} disabled={currentStep === 0} className="btn-secondary">
                        <ChevronLeft size={18} /> Previous
                    </button>
                    <div className="flex items-center gap-3">
                        <button type="button" onClick={onClose} className="px-6 py-2.5 text-gray-600 font-semibold hover:bg-white transition-all">Cancel</button>
                        <button type="button" onClick={currentStep === steps.length - 1 ? handleSubmit : nextStep} className="btn-primary flex items-center gap-2">
                            {currentStep === steps.length - 1 ? "Confirm Admission" : "Next Step"}
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
            <style jsx>{`
        .input-field {
          width: 100%;
          padding: 0.625rem 1rem;
          border: 1px solid #e5e7eb;
          border-radius: 0.5rem;
          outline: none;
          transition: all 0.2s;
          font-size: 0.875rem;
        }
        .input-field:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.1);
        }
        .btn-primary {
          background-color: #2563eb;
          color: white;
          padding: 0.625rem 1.75rem;
          border-radius: 0.5rem;
          font-weight: 600;
          font-size: 0.875rem;
          box-shadow: 0 4px 6px -1px rgba(37, 99, 235, 0.2);
        }
        .btn-primary:hover {
          background-color: #1d4ed8;
        }
        .btn-secondary {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.625rem 1.25rem;
          color: #4b5563;
          font-weight: 600;
          font-size: 0.875rem;
        }
        .btn-secondary:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>
        </div>
    );
}
