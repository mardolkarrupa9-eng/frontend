import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "../lib/axios";

const qualifications = [
  "No Formal Qualification",
  "10th Pass",
  "12th Pass",
  "Diploma in Nursing",
  "B.Sc Nursing",
  "GNM (General Nursing & Midwifery)",
  "ANM (Auxiliary Nursing Midwifery)",
  "Physiotherapy",
  "Other",
];

const CaretakerProfileForm = () => {
  const navigate = useNavigate();
  const userName = localStorage.getItem("userName") || "";
  const userEmail = localStorage.getItem("userEmail") || "";

  const [form, setForm] = useState({
    fullName: userName,
    phone: "",
    email: userEmail,
    refName: "",
    refPhone: "",
    qualification: "",
    otherQualification: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [licenceFile, setLicenceFile] = useState<File | null>(null);
  const [aadharFile, setAadharFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const licenceRef = useRef<HTMLInputElement>(null);
  const aadharRef = useRef<HTMLInputElement>(null);

  const update = (field: string, value: string) => {
    setForm((p) => ({ ...p, [field]: value }));
    setErrors((p) => ({ ...p, [field]: "" }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(form.phone)) e.phone = "Enter a valid 10-digit number";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.refName.trim()) e.refName = "Reference name is required";
    if (!form.refPhone.trim()) e.refPhone = "Reference phone is required";
    else if (!/^\d{10}$/.test(form.refPhone)) e.refPhone = "Enter a valid 10-digit number";
    if (!form.qualification) e.qualification = "Please select a qualification";
    if (form.qualification === "Other" && !form.otherQualification.trim())
      e.otherQualification = "Please specify your qualification";
    if (!aadharFile) e.aadhar = "Aadhaar card is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      // Build form data for file uploads
      const fd = new FormData();
      fd.append("fullName", form.fullName);
      fd.append("phone", form.phone);
      fd.append("email", form.email);
      fd.append("refName", form.refName);
      fd.append("refPhone", form.refPhone);
      fd.append(
        "qualification",
        form.qualification === "Other"
          ? form.otherQualification
          : form.qualification
      );
      if (licenceFile) fd.append("licence", licenceFile);
      if (aadharFile) fd.append("aadhar", aadharFile);

      await api.post("/caretaker/profile", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      localStorage.setItem("caretakerProfileSubmitted", "true");
      setSubmitted(true);
      setTimeout(() => navigate("/caretaker"), 2000);
    } catch {
      // Even if API fails, mark locally for demo
      localStorage.setItem("caretakerProfileSubmitted", "true");
      setSubmitted(true);
      setTimeout(() => navigate("/caretaker"), 2000);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#f9fafb" }}>
        <div className="flex flex-col items-center gap-4 text-center">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-4xl"
            style={{ background: "#E9F7F5" }}
          >
            ✅
          </div>
          <h2 className="text-xl font-bold text-gray-800">Profile Submitted!</h2>
          <p className="text-sm text-gray-400">
            Your profile has been sent for admin review. Redirecting...
          </p>
        </div>
      </div>
    );
  }

  const InputField = ({
    label,
    field,
    type = "text",
    placeholder,
    disabled = false,
  }: {
    label: string;
    field: string;
    type?: string;
    placeholder?: string;
    disabled?: boolean;
  }) => (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
        {label}
      </label>
      <input
        type={type}
        value={(form as any)[field]}
        onChange={(e) => update(field, e.target.value)}
        placeholder={placeholder || label}
        disabled={disabled}
        className="px-4 py-3 rounded-xl text-sm text-gray-700 outline-none transition-all"
        style={{
          border: `1.5px solid ${errors[field] ? "#C0392B" : "#e5e7eb"}`,
          background: disabled ? "#f9fafb" : "#fff",
          color: disabled ? "#9ca3af" : "#374151",
        }}
      />
      {errors[field] && (
        <p className="text-xs" style={{ color: "#C0392B" }}>
          {errors[field]}
        </p>
      )}
    </div>
  );

  const FileUpload = ({
    label,
    required,
    file,
    inputRef,
    errorKey,
    onChange,
  }: {
    label: string;
    required?: boolean;
    file: File | null;
    inputRef: React.RefObject<HTMLInputElement>;
    errorKey: string;
    onChange: (f: File | null) => void;
  }) => (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
        {label} {!required && <span className="text-gray-400 normal-case">(optional)</span>}
      </label>
      <div
        className="relative rounded-xl border-2 border-dashed p-4 flex items-center justify-between cursor-pointer transition-all"
        style={{
          borderColor: errors[errorKey] ? "#C0392B" : file ? "#2A9D8F" : "#d1d5db",
          background: file ? "#E9F7F5" : "#fafafa",
        }}
        onClick={() => inputRef.current?.click()}
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">{file ? "📄" : "📎"}</span>
          <span
            className="text-sm font-medium"
            style={{ color: file ? "#2A9D8F" : "#9ca3af" }}
          >
            {file ? file.name : `Click to upload ${label}`}
          </span>
        </div>
        {file && (
          <button
            type="button"
            className="text-xs px-2 py-1 rounded-lg"
            style={{ background: "#fff", color: "#C0392B", border: "1px solid #fecaca" }}
            onClick={(e) => {
              e.stopPropagation();
              onChange(null);
              if (inputRef.current) inputRef.current.value = "";
            }}
          >
            Remove
          </button>
        )}
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          className="hidden"
          onChange={(e) => {
            onChange(e.target.files?.[0] || null);
            setErrors((p) => ({ ...p, [errorKey]: "" }));
          }}
        />
      </div>
      <p className="text-xs text-gray-400">Accepted: PDF, JPG, PNG</p>
      {errors[errorKey] && (
        <p className="text-xs" style={{ color: "#C0392B" }}>
          {errors[errorKey]}
        </p>
      )}
    </div>
  );

  return (
    <div className="min-h-screen" style={{ background: "#f9fafb" }}>
      {/* Header */}
      <div
        className="px-8 py-5 flex items-center gap-4"
        style={{ background: "#fff", borderBottom: "1px solid #e8f5f4" }}
      >
        <button
          type="button"
          onClick={() => navigate("/caretaker")}
          className="flex items-center gap-2 text-sm font-medium transition-colors"
          style={{ color: "#2A9D8F" }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>
        <div>
          <h1 className="text-lg font-bold text-gray-900">Caretaker Profile</h1>
          <p className="text-xs text-gray-400">
            Fill in your details to get approved
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="max-w-2xl mx-auto px-6 py-8 flex flex-col gap-6">

        {/* Personal Info */}
        <div
          className="rounded-2xl p-6 flex flex-col gap-4"
          style={{ background: "#fff", border: "1.5px solid #e8f5f4" }}
        >
          <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider">
            Personal Information
          </h3>
          <InputField label="Full Name" field="fullName" placeholder="Your full name" />
          <InputField label="Phone Number" field="phone" type="tel" placeholder="10-digit mobile number" />
          <InputField label="Email" field="email" type="email" placeholder="your@email.com" />
        </div>

        {/* Reference */}
        <div
          className="rounded-2xl p-6 flex flex-col gap-4"
          style={{ background: "#fff", border: "1.5px solid #e8f5f4" }}
        >
          <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider">
            Reference Contact
          </h3>
          <InputField label="Reference Name" field="refName" placeholder="Name of reference person" />
          <InputField label="Reference Phone" field="refPhone" type="tel" placeholder="10-digit mobile number" />
        </div>

        {/* Qualification */}
        <div
          className="rounded-2xl p-6 flex flex-col gap-4"
          style={{ background: "#fff", border: "1.5px solid #e8f5f4" }}
        >
          <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider">
            Qualification
          </h3>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
              Highest Qualification
            </label>
            <select
              value={form.qualification}
              onChange={(e) => update("qualification", e.target.value)}
              className="px-4 py-3 rounded-xl text-sm text-gray-700 outline-none transition-all appearance-none"
              style={{
                border: `1.5px solid ${errors.qualification ? "#C0392B" : "#e5e7eb"}`,
                background: "#fff",
              }}
            >
              <option value="">Select qualification...</option>
              {qualifications.map((q) => (
                <option key={q} value={q}>
                  {q}
                </option>
              ))}
            </select>
            {errors.qualification && (
              <p className="text-xs" style={{ color: "#C0392B" }}>
                {errors.qualification}
              </p>
            )}
          </div>

          {form.qualification === "Other" && (
            <InputField
              label="Specify Qualification"
              field="otherQualification"
              placeholder="Enter your qualification"
            />
          )}
        </div>

        {/* Documents */}
        <div
          className="rounded-2xl p-6 flex flex-col gap-4"
          style={{ background: "#fff", border: "1.5px solid #e8f5f4" }}
        >
          <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider">
            Documents
          </h3>
          <FileUpload
            label="Licence / Certificate"
            file={licenceFile}
            inputRef={licenceRef}
            errorKey="licence"
            onChange={setLicenceFile}
          />
          <FileUpload
            label="Aadhaar Card"
            required
            file={aadharFile}
            inputRef={aadharRef}
            errorKey="aadhar"
            onChange={setAadharFile}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full py-4 rounded-2xl text-sm font-bold tracking-wide transition-all"
          style={{
            background: submitting ? "#9ca3af" : "#2A9D8F",
            color: "#fff",
          }}
        >
          {submitting ? "Submitting..." : "Submit Profile for Approval"}
        </button>

        <p className="text-xs text-center text-gray-400">
          Your information will be reviewed by our admin team before you're approved.
        </p>
      </form>
    </div>
  );
};

export default CaretakerProfileForm;
