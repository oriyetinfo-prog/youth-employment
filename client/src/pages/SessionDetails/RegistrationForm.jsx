import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import toast from 'react-hot-toast';
import { useNavigate } from "react-router-dom";

const API = "http://localhost:3000/api/session"; // backend url

const RegistrationForm = ({ sessionId }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    country: "",
    city: "",
    current_status: "",
    institution: "",
    field: "",
    verification_code: ""
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // console.log(formData);
  const validateStep = () => {
    if (currentStep === 1) {
      if (!formData.full_name || !formData.email || !formData.phone || !formData.country) {
        toast("Please fill all required fields");
        return false;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        alert("Invalid email");
        return false;
      }
    }

    if (currentStep === 2) {
      if (!formData.current_status || !formData.institution || !formData.field) {
        alert("Please complete academic info");
        return false;
      }
    }

    if (currentStep === 3) {
      if (!formData.verification_code || formData.verification_code.length !== 6) {
        alert("Enter valid 6 digit code");
        return false;
      }
    }

    return true;
  };

  // ✅ MOVE NEXT
  const nextStep = async () => {
    if (!validateStep()) return;

    // ✅ When entering verification step -> send email
    if (currentStep === 2) {
      try {
        setLoading(true);
        await axios.post(`${API}/registration/send-code`, {
          name: formData.full_name,
          email: formData.email,
          sessionId
        });
        alert("Verification code sent ✅");
      } catch (err) {
        alert(err.response?.data?.message || "Failed to send code");
        setLoading(false);
        return;
      }
    }

    setLoading(false);
    setCurrentStep(currentStep + 1);
  };

  const prevStep = () => setCurrentStep(currentStep - 1);

  // ✅ RESEND
  const resendCode = async () => {
    try {
      setLoading(true);
      await axios.post(`${API}/send-code`, {
        name: formData.full_name,
        email: formData.email,
        sessionId
      });
      Swal.fire({
        title: "code Resent. please check your email",
        icon: "success",
        draggable: true
      });
    } catch {
      alert("Failed to resend code");
    } finally {
      setLoading(false);
    }
  };




  // ✅ FINAL SUBMIT
  const handleSubmit = async () => {
    if (!validateStep()) return;

    try {
      setLoading(true);
      const res = await axios.post(`${API}/registration/verify-and-register`, {
        email: formData.email,
        code: formData.verification_code
      });

      Swal.fire({
        title: res.data.message || "Registration successful ✅",
        icon: "success",
        draggable: true
      });

      setLoading(false);


      navigate(`/payment/${sessionId}/${formData.email}`)

    } catch (err) {
      Swal.fire({
        title: err.response?.data?.message || "Verification failed",
        icon: "error",
        draggable: true
      });
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex justify-between items-start">
            {[
              { step: 1, name: "Personal" },
              { step: 2, name: "Academic" },
              { step: 3, name: "Verify" }
            ].map((item, index) => (
              <div key={item.step} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all ${
                    currentStep >= item.step
                      ? "bg-linear-to-br from-blue-500 to-purple-500 text-white shadow-lg"
                      : "bg-gray-200 text-gray-500"
                  }`}>
                    {item.step}
                  </div>
                  <span className={`text-sm font-semibold mt-2 transition-colors ${
                    currentStep >= item.step ? "text-purple-600" : "text-slate-400"
                  }`}>
                    {item.name}
                  </span>
                </div>
                {index < 2 && (
                  <div className={`h-1 flex-1 mx-4 mt-6 transition-all ${
                    currentStep > item.step ? "bg-linear-to-r from-purple-500 to-blue-500" : "bg-gray-200"
                  }`}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 px-6 py-6 text-white">
            <h2 className="text-2xl sm:text-3xl font-bold">Registration Form</h2>
            <p className="text-sm text-blue-100 mt-1">
              Step {currentStep} of 3 - {currentStep === 1 ? "Personal Information" : currentStep === 2 ? "Academic Information" : "Email Verification"}
            </p>
          </div>

          <div className="p-6 sm:p-8">
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="transition-all duration-500">
                <div className="flex items-center gap-3 mb-6 pb-3 border-b-2 border-slate-200">
                  <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">Personal Information</h3>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="full_name"
                      value={formData.full_name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3.5 bg-slate-50 border-2 border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all text-slate-900 font-medium"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3.5 bg-slate-50 border-2 border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all text-slate-900 font-medium"
                      placeholder="you@example.com"
                      required
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3.5 bg-slate-50 border-2 border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all text-slate-900 font-medium"
                        placeholder="+880 1XXXXXXXXX"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">
                        Country <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3.5 bg-slate-50 border-2 border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all text-slate-900 font-medium"
                        placeholder="Bangladesh"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3.5 bg-slate-50 border-2 border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all text-slate-900 font-medium"
                      placeholder="Dhaka"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Academic Information */}
            {currentStep === 2 && (
              <div className="transition-all duration-500">
                <div className="flex items-center gap-3 mb-6 pb-3 border-b-2 border-slate-200">
                  <div className="w-10 h-10 bg-linear-to-br from-green-500 to-teal-500 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M12 14l9-5-9-5-9 5 9 5z"></path>
                      <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">Academic Information</h3>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      Current Status <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="current_status"
                      value={formData.current_status}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3.5 bg-slate-50 border-2 border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all text-slate-900 font-medium"
                    >
                      <option value="">Select your status</option>
                      <option value="Undergraduate">Undergraduate</option>
                      <option value="Graduate">Graduate</option>
                      <option value="Researcher">Researcher</option>
                      <option value="Professional">Professional</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      Institution / Organization <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="institution"
                      value={formData.institution}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3.5 bg-slate-50 border-2 border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all text-slate-900 font-medium"
                      placeholder="University of Dhaka"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      Field of Study / Work <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="field"
                      value={formData.field}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3.5 bg-slate-50 border-2 border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all text-slate-900 font-medium"
                      placeholder="Computer Science & Engineering"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Email Verification */}
            {currentStep === 3 && (
              <div className="transition-all duration-500">
                <div className="flex items-center gap-3 mb-6 pb-3 border-b-2 border-slate-200">
                  <div className="w-10 h-10 bg-linear-to-br from-pink-500 to-red-500 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">Email Verification</h3>
                </div>

                <div className="text-center mb-8">
                  <p className="text-slate-600 mb-2">We've sent a 6-digit code to</p>
                  <p className="text-lg font-bold text-blue-600">{formData.email || "your email"}</p>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 text-center">
                    Enter Verification Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="verification_code"
                    value={formData.verification_code}
                    onChange={handleInputChange}
                    maxLength="6"
                    className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:bg-white transition-all text-slate-900 font-bold text-2xl text-center tracking-widest"
                    placeholder="000000"
                  />
                  <p className="text-sm text-slate-500 text-center mt-3">
                    Didn't receive the code?{" "}
                    <button
                      type="button"
                      onClick={resendCode}
                      disabled={loading}
                      className="text-blue-600 font-semibold hover:underline disabled:opacity-50"
                    >
                      {loading ? "Sending..." : "Resend"}
                    </button>
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4 mt-8">
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={prevStep}
                  disabled={loading}
                  className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold py-4 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
              )}

              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={loading}
                  className="flex-1 bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Processing..." : "Next Step"}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={loading}
                  className="flex-1 bg-linear-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Verifying..." : "Complete Registration"}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationForm;