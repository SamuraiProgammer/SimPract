import React, { useState } from "react";

const OtpStep = ({
  mode,
  email,
  phone,
  countryCode,
  onBack,
  onVerified,
}) => {
  const [otp, setOtp] = React.useState(["", "", "", "", "", ""]);
  const [focusedIndex, setFocusedIndex] = React.useState(null);
  const [timer, setTimer] = React.useState(30);
  const inputsRef = React.useRef([]);

  const isComplete = otp.every((digit) => digit !== "");

  // Timer countdown
  React.useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const updated = [...otp];
    updated[index] = value;
    setOtp(updated);

    if (value && index < 5) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  const resendOtp = () => {
    setTimer(30);
  };

  return (
    <div className="w-full max-w-xl">

      {/* Heading */}
      {/* <h1 className="text-4xl font-semibold text-[#1F3B2C] mb-4 text-center">
        Enter OTP
      </h1> */}

      <p className="text-gray-600 mb-12 text-center">
        Sent to{" "}
        {mode === "email"
          ? email
          : `${countryCode} ${phone}`}
      </p>

      {/* OTP Boxes */}
      <div className="flex justify-center gap-4 mb-10">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => (inputsRef.current[index] = el)}
            value={digit}
            onChange={(e) =>
              handleChange(e.target.value, index)
            }
            onFocus={() => setFocusedIndex(index)}
            onBlur={() => setFocusedIndex(null)}
            onKeyDown={(e) =>
              handleKeyDown(e, index)
            }
            maxLength={1}
            className={`w-14 h-16 text-center text-xl rounded-md outline-none transition-all
              ${
                focusedIndex === index
                  ? "border-2 border-black"
                  : "border border-gray-300"
              }`}
          />
        ))}
      </div>

      {/* Continue Button */}
      <button
        disabled={!isComplete}
        onClick={onVerified}
        className={`w-full h-14 rounded-full text-black font-semibold text-lg transition-all
          ${
            isComplete
              ? "bg-[#ffc700]"
              : "bg-[#ffe999]"
          }`}
      >
        Continue
      </button>

      {/* Resend */}
      <div className="text-center mt-6">
        {timer > 0 ? (
          <p className="text-gray-500 text-sm">
            Resend OTP in {timer}s
          </p>
        ) : (
          <button
            onClick={resendOtp}
            className="text-[#1F3B2C] underline font-medium"
          >
            Resend OTP
          </button>
        )}
      </div>

      {/* Back */}
      <div className="text-center mt-4">
        <button
          onClick={onBack}
          className="text-gray-500 text-sm underline"
        >
          Go back
        </button>
      </div>
    </div>
  );
};

const LoginPage = () => {
  const [step, setStep] = useState(1); // ✅ FIXED
  const [mode, setMode] = useState("email");
  const [focused, setFocused] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+91");

  const isValidEmail = (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  const emailError = email && !isValidEmail(email);
  const phoneValid = phone.length === 10;

  const isValid =
    mode === "email"
      ? isValidEmail(email)
      : phoneValid;

  return (
    <div className="min-h-screen bg-[#FFF] flex flex-col items-center pt-16 px-4">

      {/* Progress Bars */}
      <div className="flex gap-6 mb-10">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={`h-[4px] w-24 rounded-full transition-all ${
              step >= s ? "bg-[#E2B93B]" : "bg-gray-300"
            }`}
          />
        ))}
      </div>

      {/* Green Banner */}
      <div className="bg-[#DFF1E4] text-[#234B33] text-sm px-6 py-4 rounded-xl w-full max-w-xl text-center mb-12">
        Sign up for a trial and <b>add your credit card within 7 days</b> to get
        50% off your monthly bill for 3 months.
      </div>

      <h1 className="text-4xl font-semibold text-[#1F3B2C] mb-4">
        {step === 1 && "Let’s get started"}
        {step === 2 && "Enter OTP"}
        {step === 3 && "Create Account"}
      </h1>

      {step === 1 && (
        <p className="text-gray-600 mb-12 text-center max-w-xl">
          We'll need a few pieces of information to help you set up your account.
        </p>
      )}

      <div className="w-full max-w-xl">

        {/* ================= STEP 1 ================= */}
        {step === 1 && (
          <>
            {mode === "email" ? (
              <div className="relative mb-4">
                <div
                  className={`relative rounded-md px-4 pt-6 pb-2 transition-all ${
                    emailError ? "bg-[#fdefef]" : "bg-white"
                  }`}
                >
                  <label
                    className={`absolute left-4 transition-all duration-200 pointer-events-none ${
                      focused || email
                        ? "top-2 text-xs text-gray-500"
                        : "top-6 text-gray-400 text-base"
                    }`}
                  >
                    Your email
                  </label>

                  <input
                    type="email"
                    value={email}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent outline-none border-none text-lg"
                  />
                </div>

                {emailError && (
                  <p className="text-red-600 text-sm mt-2">
                    please enter a valid email address.
                  </p>
                )}
              </div>
            ) : (
              <div className="relative mb-6">
                <div className="flex items-center bg-white rounded-md px-4 pt-6 pb-2">
                  <select
                    value={countryCode}
                    onChange={(e) =>
                      setCountryCode(e.target.value)
                    }
                    className="bg-transparent border-none outline-none text-lg mr-4"
                  >
                    <option value="+91">+91</option>
                    <option value="+1">+1</option>
                  </select>

                  <div className="relative flex-1">
                    <label
                      className={`absolute left-0 transition-all duration-200 pointer-events-none ${
                        phone
                          ? "top-[-14px] text-xs text-gray-500"
                          : "top-0 text-gray-400 text-base"
                      }`}
                    >
                      Mobile number
                    </label>

                    <input
                      type="text"
                      value={phone}
                      maxLength={10}
                      onChange={(e) =>
                        setPhone(
                          e.target.value.replace(/\D/g, "")
                        )
                      }
                      className="w-full bg-transparent outline-none border-none text-lg"
                    />
                  </div>
                </div>
              </div>
            )}

            <button
              disabled={!isValid}
              onClick={() => setStep(2)} // ✅ FIXED
              className={`w-full h-14 rounded-full text-black font-semibold text-lg transition-all ${
                isValid ? "bg-[#ffc700]" : "bg-[#ffe999]"
              }`}
            >
              Continue
            </button>

            <div className="text-center mt-6">
              <button
                onClick={() =>
                  setMode(mode === "email" ? "mobile" : "email")
                }
                className="text-[#1F3B2C] font-medium underline"
              >
                Continue with {mode === "email" ? "Mobile" : "Email"}
              </button>
            </div>
          </>
        )}

        {/* ================= STEP 2 ================= */}
        {step === 2 && (
          <OtpStep
            mode={mode}
            email={email}
            phone={phone}
            countryCode={countryCode}
            onBack={() => setStep(1)}
            onVerified={() => setStep(3)}
          />
        )}

        {/* ================= STEP 3 ================= */}
{step === 3 && (
  <>
    <h1 className="text-4xl font-semibold text-[#1F3B2C] mb-4 text-center">
      Add the essentials
    </h1>

    <p className="text-gray-600 mb-12 text-center">
      Just enter your name and choose your details.
    </p>

    <div className="space-y-10">

      {/* First Name */}
      <div>
        <label className="block text-[#1F3B2C] mb-2">
          First name
        </label>
        <input
          type="text"
          className="w-full border-b border-gray-400 focus:outline-none focus:border-[#1F3B2C] pb-2 text-lg"
          placeholder="Enter first name"
        />
      </div>

      {/* Last Name */}
      <div>
        <label className="block text-[#1F3B2C] mb-2">
          Last name
        </label>
        <input
          type="text"
          className="w-full border-b border-gray-400 focus:outline-none focus:border-[#1F3B2C] pb-2 text-lg"
          placeholder="Enter last name"
        />
      </div>

      {/* DOB */}
      <div>
        <label className="block text-[#1F3B2C] mb-2">
          Date of Birth
        </label>
        <input
          type="date"
          className="w-full border-b border-gray-400 focus:outline-none focus:border-[#1F3B2C] pb-2 text-lg bg-transparent"
        />
      </div>

      {/* Gender */}
      <div>
        <label className="block text-[#1F3B2C] mb-4">
          Gender
        </label>

        <div className="flex gap-6">
          {["Male", "Female", "Other"].map((g) => (
            <label key={g} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="gender"
                value={g}
                className="accent-[#E2B93B]"
              />
              <span className="text-gray-700">{g}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Next Button */}
      <button
        className="w-full h-14 rounded-full bg-[#ffc700] text-black font-semibold text-lg transition-all"
      >
        Next
      </button>

      {/* Back */}
      <div className="text-center">
        <button
          onClick={() => setStep(2)}
          className="text-[#1F3B2C] underline"
        >
          Go back
        </button>
      </div>

    </div>
  </>
)}

      </div>
    </div>
  );
};

export default LoginPage