import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { registerParticipant } from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  course: "",
  topic: "",
  team_member: "",
};

export default function Register() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // ✅ Validation
  const validate = () => {
    const errs = {};

    if (!form.name.trim()) errs.name = "Full name is required";
    else if (form.name.length < 2) errs.name = "Minimum 2 characters";

    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Invalid email";

    if (!form.phone.trim()) errs.phone = "Phone is required";
    else if (!/^[0-9]{10}$/.test(form.phone))
      errs.phone = "Enter 10 digit number";

    if (!form.course.trim()) errs.course = "Course is required";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // ✅ Handle Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // ✅ Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      toast.error("Fix errors first");
      return;
    }

    setLoading(true);
    try {
      const res = await registerParticipant(form);

      if (res.success) {
        toast.success("Registered successfully");

        navigate("/confirmation", {
          state: {
            name: res.data.name,
            registrationNumber: res.data.registration_number,
          },
        });
      }
    } catch (err) {
      toast.error("Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: "name", label: "Full Name", type: "text", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "phone", label: "Phone Number", type: "tel", required: true },
    { name: "course", label: "Course / Year", type: "text", required: true },
    { name: "topic", label: "Project Topic", type: "text", required: false },
    { name: "team_member", label: "Team Member", type: "text", required: false },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-10 px-4">
      {loading && <LoadingSpinner fullScreen text="Submitting..." />}

      <div className="max-w-lg mx-auto">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Register
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Fill the form to participate in DEVCLASH
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white border rounded-lg p-6 shadow-sm"
        >
          <div className="space-y-4">
            {fields.map((field) => (
              <div key={field.name}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {field.label}
                  {field.required && (
                    <span className="text-red-500 ml-1">*</span>
                  )}
                </label>

                <input
                  type={field.type}
                  name={field.name}
                  value={form[field.name]}
                  onChange={handleChange}
                  placeholder={field.label}
                  className={`w-full border rounded-md px-3 py-2 text-sm 
                  focus:outline-none focus:ring-2 focus:ring-blue-500 
                  ${
                    errors[field.name]
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                />

                {errors[field.name] && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors[field.name]}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className="mt-5 w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition disabled:opacity-50"
          >
            Submit Registration
          </button>

          <p className="text-xs text-gray-500 text-center mt-3">
            Make sure all details are correct before submitting.
          </p>
        </form>
      </div>
    </div>
  );
}