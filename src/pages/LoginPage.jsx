import React, { useState } from "react";
import emailjs from '@emailjs/browser';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const LoginPage = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [gender, setGender] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const isValidEmail = (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const emailError = email && !isValidEmail(email);
  const phoneValid = phone.length === 10;

  const isFormValid =
    firstName.trim() !== "" &&
    lastName.trim() !== "" &&
    isValidEmail(email) &&
    phoneValid &&
    gender !== "";

  const handleSubmit = async () => {
    if (!isFormValid) return;

    setIsSubmitting(true);

    // Template parameters that will be sent to EmailJS
    const templateParams = {
      first_name: firstName,
      last_name: lastName,
      user_email: email,
      phone_number: `${countryCode} ${phone}`,
      gender: gender,
      to_email: 'info@learninghub.org', // This will be used in the template
      current_time: new Date().toLocaleString('en-US', {
        dateStyle: 'full',
        timeStyle: 'short'
      })
    };

    try {
      // Replace these with your actual EmailJS credentials
      await emailjs.send(
        'service_fui90bn',      // Replace with your Service ID
        'template_yof1t9p',     // Replace with your Template ID
        templateParams,
        '67epvYQQJak-mMahR'       // Replace with your Public Key
      );

      

// Replace alert with:
toast.success('Registration submitted successfully! We will contact you soon');
setTimeout(() => {
  window.location.href = "/";
}, 1500);
      
      // Reset form
      setFirstName("");
      setLastName("");
      setEmail("");
      setPhone("");
      setGender("");

      // Navigate to home page after 1 second
setTimeout(() => {
  navigate("/");
}, 1000);
      
    } catch (error) {
      console.error('Failed to send email:', error);
      alert('Failed to submit registration. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF] flex flex-col items-center pt-16 px-4">
      <h1 className="text-4xl font-semibold text-[#1F3B2C] mb-4 text-center">
        Create Account
      </h1>

      <p className="text-gray-600 mb-12 text-center max-w-xl">
        Just enter your name and choose your details.
      </p>

      <div className="w-full max-w-xl">
        <div className="space-y-10">
          {/* First Name */}
          <div>
            <label className="block text-[#1F3B2C] mb-2">
              First name <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full border-b border-gray-400 focus:outline-none focus:border-[#1F3B2C] pb-2 text-lg"
              placeholder="Enter first name"
              required
              disabled={isSubmitting}
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="block text-[#1F3B2C] mb-2">
              Last name <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full border-b border-gray-400 focus:outline-none focus:border-[#1F3B2C] pb-2 text-lg"
              placeholder="Enter last name"
              required
              disabled={isSubmitting}
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-[#1F3B2C] mb-2">
              Email <span className="text-red-600">*</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full border-b pb-2 text-lg focus:outline-none ${
                emailError
                  ? "border-red-600 focus:border-red-600"
                  : "border-gray-400 focus:border-[#1F3B2C]"
              }`}
              placeholder="Enter your email"
              required
              disabled={isSubmitting}
            />
            {emailError && (
              <p className="text-red-600 text-sm mt-2">
                Please enter a valid email address.
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-[#1F3B2C] mb-2">
              Mobile number <span className="text-red-600">*</span>
            </label>
            <div className="flex items-center border-b border-gray-400 focus-within:border-[#1F3B2C] pb-2">
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className="bg-transparent border-none outline-none text-lg mr-4"
                disabled={isSubmitting}
              >
                <option value="+91">+91</option>
                <option value="+1">+1</option>
              </select>

              <input
                type="text"
                value={phone}
                maxLength={10}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                className="flex-1 bg-transparent outline-none border-none text-lg"
                placeholder="Enter mobile number"
                required
                disabled={isSubmitting}
              />
            </div>
            {phone && !phoneValid && (
              <p className="text-red-600 text-sm mt-2">
                Please enter a valid 10-digit phone number.
              </p>
            )}
          </div>

          {/* Gender */}
          <div>
            <label className="block text-[#1F3B2C] mb-4">
              Gender <span className="text-red-600">*</span>
            </label>

            <div className="flex gap-6">
              {["Male", "Female", "Other"].map((g) => (
                <label
                  key={g}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="gender"
                    value={g}
                    checked={gender === g}
                    onChange={(e) => setGender(e.target.value)}
                    className="accent-[#E2B93B]"
                    required
                    disabled={isSubmitting}
                  />
                  <span className="text-gray-700">{g}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={!isFormValid || isSubmitting}
            className={`w-full h-14 rounded-full text-black font-semibold text-lg transition-all ${
              isFormValid && !isSubmitting 
                ? "bg-[#ffc700] hover:bg-[#e6b300] cursor-pointer" 
                : "bg-[#ffe999] cursor-not-allowed"
            }`}
          >
            {isSubmitting ? "Submitting..." : "Register"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;