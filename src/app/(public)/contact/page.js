"use client";

import { imageBackground } from "@/lib/image-url";
import Image from "@/components/SiteImage";
import RouteLoading from "@/components/RouteLoading";
import PhoneCountryInput from "@/components/PhoneCountryInput";
import {
  DEFAULT_COUNTRY_CODE,
  MAX_FULL_NAME_LENGTH,
  MAX_MESSAGE_LENGTH,
  MAX_NAME_PART_LENGTH,
  formatPhoneWithCountryCode,
  sanitizePersonName,
  validateEmailAddress,
  validateMessageText,
  validatePersonName,
  validatePhoneNumber,
} from "@/lib/form-validation";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

function ContactPageContent() {
  const searchParams = useSearchParams();
  const jobTitle = searchParams.get("job");
  const devName = searchParams.get("developer");
  const serviceParam = searchParams.get("service");
  const roleParam = searchParams.get("role");

  // General contact states
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    countryCode: DEFAULT_COUNTRY_CODE,
    phone: "",
    service: serviceParam || "",
    message: devName
      ? `I am interested in hiring ${devName} as a ${roleParam || "Developer"} for ${serviceParam || "Development"}. Please contact me with more details.`
      : "",
    developerName: devName || "",
    details: devName
      ? `Developer Name: ${devName}\nTechnology/Role: ${roleParam || "Developer"}`
      : ""
  });

  // Application form states
  const [appData, setAppData] = useState({
    name: "",
    email: "",
    countryCode: DEFAULT_COUNTRY_CODE,
    phone: "",
    position: jobTitle || "",
    resume: null
  });

  const [status, setStatus] = useState({ type: "", message: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [appFieldErrors, setAppFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateContactField = (field, values) => {
    switch (field) {
      case "firstName":
        return validatePersonName(values.firstName, "First name", {
          required: true,
          minLength: 2,
          maxLength: MAX_NAME_PART_LENGTH,
        });
      case "lastName":
        return validatePersonName(values.lastName, "Last name", {
          required: true,
          minLength: 1,
          maxLength: MAX_NAME_PART_LENGTH,
        });
      case "email":
        return validateEmailAddress(values.email);
      case "phone":
        return validatePhoneNumber(values.phone, values.countryCode, { required: true });
      case "message":
        return validateMessageText(values.message, {
          required: true,
          minLength: 10,
          maxLength: MAX_MESSAGE_LENGTH,
        });
      default:
        return "";
    }
  };

  const validateAppField = (field, values) => {
    switch (field) {
      case "name":
        return validatePersonName(values.name, "Full name", {
          required: true,
          minLength: 2,
          maxLength: MAX_FULL_NAME_LENGTH,
        });
      case "email":
        return validateEmailAddress(values.email);
      case "phone":
        return validatePhoneNumber(values.phone, values.countryCode, { required: true });
      case "resume": {
        if (!values.resume) return "Please upload your resume (PDF or DOCX, max 5MB).";
        const fileName = values.resume.name.toLowerCase();
        if (!fileName.endsWith(".pdf") && !fileName.endsWith(".docx")) {
          return "Only PDF or DOCX files are allowed.";
        }
        if (values.resume.size > 5 * 1024 * 1024) {
          return "Resume file size must be 5MB or less.";
        }
        return "";
      }
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let nextValue = value;

    if (name === "firstName" || name === "lastName") {
      nextValue = sanitizePersonName(value, MAX_NAME_PART_LENGTH);
    } else if (name === "email") {
      nextValue = value.replace(/\s/g, "");
    } else if (name === "service") {
      nextValue = value.slice(0, 80);
    } else if (name === "message") {
      nextValue = value.slice(0, MAX_MESSAGE_LENGTH);
    }

    setFormData((prev) => {
      const updated = { ...prev, [name]: nextValue };
      if (fieldErrors[name]) {
        setFieldErrors((errs) => ({ ...errs, [name]: validateContactField(name, updated) }));
      }
      return updated;
    });
  };

  const handleBlur = (field) => {
    setFieldErrors((prev) => ({ ...prev, [field]: validateContactField(field, formData) }));
  };

  const handleAppChange = (e) => {
    const { name, value } = e.target;
    let nextValue = value;

    if (name === "name") {
      nextValue = sanitizePersonName(value, MAX_FULL_NAME_LENGTH);
    } else if (name === "email") {
      nextValue = value.replace(/\s/g, "");
    }

    setAppData((prev) => {
      const updated = { ...prev, [name]: nextValue };
      if (appFieldErrors[name]) {
        setAppFieldErrors((errs) => ({ ...errs, [name]: validateAppField(name, updated) }));
      }
      return updated;
    });
  };

  const handleAppBlur = (field) => {
    setAppFieldErrors((prev) => ({ ...prev, [field]: validateAppField(field, appData) }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    setAppData((prev) => {
      const updated = { ...prev, resume: file };
      setAppFieldErrors((errs) => ({ ...errs, resume: validateAppField("resume", updated) }));
      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = {
      firstName: validateContactField("firstName", formData),
      lastName: validateContactField("lastName", formData),
      email: validateContactField("email", formData),
      phone: validateContactField("phone", formData),
      message: validateContactField("message", formData),
    };
    const cleanedErrors = Object.fromEntries(Object.entries(errors).filter(([, msg]) => msg));
    setFieldErrors(cleanedErrors);

    if (Object.keys(cleanedErrors).length > 0) {
      setStatus({ type: "error", message: "Please fix the highlighted fields before submitting." });
      return;
    }

    setLoading(true);
    setStatus({ type: "", message: "" });

    const fullName = `${formData.firstName.trim()} ${formData.lastName.trim()}`.trim();
    const formattedPhone = formatPhoneWithCountryCode(formData.countryCode, formData.phone);
    let finalMessage = formData.message.trim();

    if (formData.developerName) {
      finalMessage += `\n\n--- Hired Developer Details ---`;
      finalMessage += `\nDeveloper Name: ${formData.developerName}`;
    }

    if (formData.service.trim()) {
      finalMessage += `\n\n--- Additional Info ---\nService: ${formData.service.trim()}`;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fullName,
          email: formData.email.trim(),
          phone: formattedPhone,
          message: finalMessage,
          service: formData.service.trim() || null,
          details: formData.details || null
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus({ type: "success", message: "Your message has been submitted successfully!" });
        setFieldErrors({});
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          countryCode: DEFAULT_COUNTRY_CODE,
          phone: "",
          service: "",
          message: "",
          developerName: "",
          details: ""
        });
      } else {
        setStatus({ type: "error", message: data.error || "Failed to submit request." });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: "error", message: "An error occurred. Please try again later." });
    } finally {
      setLoading(false);
    }
  };

  const handleAppSubmit = async (e) => {
    e.preventDefault();
    const errors = {
      name: validateAppField("name", appData),
      email: validateAppField("email", appData),
      phone: validateAppField("phone", appData),
      resume: validateAppField("resume", appData),
    };
    const cleanedErrors = Object.fromEntries(Object.entries(errors).filter(([, msg]) => msg));
    setAppFieldErrors(cleanedErrors);

    if (Object.keys(cleanedErrors).length > 0 || !appData.position) {
      setStatus({ type: "error", message: "Please fill all required fields accurately." });
      return;
    }

    setLoading(true);
    setStatus({ type: "", message: "" });

    const formattedPhone = formatPhoneWithCountryCode(appData.countryCode, appData.phone);
    const data = new FormData();
    data.append("name", appData.name.trim());
    data.append("email", appData.email.trim());
    data.append("phone", formattedPhone);
    data.append("position", appData.position);
    data.append("resume", appData.resume);

    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        body: data,
      });
      const resData = await res.json();
      if (res.ok) {
        setStatus({ type: "success", message: "Application submitted successfully!" });
        setAppFieldErrors({});
        setAppData({
          name: "",
          email: "",
          countryCode: DEFAULT_COUNTRY_CODE,
          phone: "",
          position: jobTitle || "",
          resume: null
        });
        const fileInput = document.getElementById("resume-upload");
        if (fileInput) fileInput.value = "";
      } else {
        setStatus({ type: "error", message: resData.error || "Failed to submit application." });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: "error", message: "An error occurred. Please try again later." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero-section">
        <div
          className="hero-content w-full h-[400px] text-white"
          style={{
            background: `${imageBackground("/assets/images/contact-us.webp")} center/cover no-repeat`,
          }}
        >
          <div className="text-center text-white px-6 lg:px-10 max-w-7xl mx-auto w-full" style={{ paddingTop: "180px", paddingBottom: "80px" }}>
            <h1 className="font-bold text-4xl md:text-5xl">{jobTitle ? `Apply for ${jobTitle}` : "Contact Us"}</h1>
            <p className="text-2xl mt-3">Transform Your Ideas into Impactful Solutions</p>
          </div>
        </div>
      </section>

      {/* ── CONTACT SECTION ── */}
      <section className="bg-white py-16 lg:py-20 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto w-full">
          {/* Top info block */}
          <div className="mb-6">
            <h3 className="font-bold text-[#0f172a] text-2xl leading-snug">
              {jobTitle ? (
                <>
                  Submit your application for <span className="text-[#b30d29]">{jobTitle}</span>
                </>
              ) : (
                <>
                  Let&apos;s Build the <span className="text-[#b30d29]">Future Together!</span>
                </>
              )}
              <br />
              Connect With Us
            </h3>
            <p className="text-[#0f172a] font-semibold text-base mt-2">
              Connect with our team for expert guidance.
            </p>

            <div className="mt-4 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Image src="/assets/images/icon/mail.png" alt="Email" width={20} height={20} />
                <h6 className="mb-0 font-bold text-[#b30d29]">Sales@guptatechweb.com</h6>
              </div>
              <div className="flex items-center gap-3">
                <Image src="/assets/images/icon/location.png" alt="Address" width={20} height={20} />
                <h6 className="mb-0 font-bold text-[#b30d29]">
                  410 Shagun Tower, Vijay Nagar, Indore (M.P)
                </h6>
              </div>
              <div className="flex items-center gap-3">
                <Image src="/assets/images/icon/call.png" alt="Phone" width={20} height={20} />
                <h6 className="mb-0 font-bold text-[#b30d29]">+91 7400554294</h6>
              </div>
            </div>
          </div>

          {/* Form + Map row */}
          <div className="flex flex-wrap items-center gap-8">

            {/* ── FORM ── */}
            <div className="w-full md:w-[calc(50%-16px)]">
              {jobTitle ? (
                /* Job Application Form */
                <form onSubmit={handleAppSubmit} noValidate>
                  <div className="mb-3">
                    <input
                      type="text"
                      name="name"
                      value={appData.name}
                      onChange={handleAppChange}
                      onBlur={() => handleAppBlur("name")}
                      maxLength={MAX_FULL_NAME_LENGTH}
                      placeholder="Full Name"
                      aria-invalid={Boolean(appFieldErrors.name)}
                      className={`w-full border bg-white text-black rounded-[6px] px-3 py-2 placeholder:text-[#888] focus:outline-none ${
                        appFieldErrors.name ? "border-red-500 focus:border-red-500" : "border-[#747272] focus:border-[#747272]"
                      }`}
                      required
                    />
                    {appFieldErrors.name && <p className="text-xs text-red-600 mt-1">{appFieldErrors.name}</p>}
                  </div>

                  <div className="mb-3">
                    <input
                      type="email"
                      name="email"
                      value={appData.email}
                      onChange={handleAppChange}
                      onBlur={() => handleAppBlur("email")}
                      placeholder="Email Address"
                      aria-invalid={Boolean(appFieldErrors.email)}
                      className={`w-full border bg-white text-black rounded-[6px] px-3 py-2 placeholder:text-[#888] focus:outline-none ${
                        appFieldErrors.email ? "border-red-500 focus:border-red-500" : "border-[#747272] focus:border-[#747272]"
                      }`}
                      required
                    />
                    {appFieldErrors.email && <p className="text-xs text-red-600 mt-1">{appFieldErrors.email}</p>}
                  </div>

                  <div className="mb-3">
                    <PhoneCountryInput
                      variant="contact"
                      countryCode={appData.countryCode}
                      phone={appData.phone}
                      onCountryCodeChange={(nextCode, nextDigits) => {
                        setAppData((prev) => {
                          const updated = { ...prev, countryCode: nextCode, phone: nextDigits };
                          if (appFieldErrors.phone) {
                            setAppFieldErrors((errs) => ({ ...errs, phone: validateAppField("phone", updated) }));
                          }
                          return updated;
                        });
                      }}
                      onPhoneChange={(digits) => {
                        setAppData((prev) => {
                          const updated = { ...prev, phone: digits };
                          if (appFieldErrors.phone) {
                            setAppFieldErrors((errs) => ({ ...errs, phone: validateAppField("phone", updated) }));
                          }
                          return updated;
                        });
                      }}
                      onBlur={() => handleAppBlur("phone")}
                      error={appFieldErrors.phone}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      name="position"
                      value={appData.position}
                      onChange={handleAppChange}
                      placeholder="Position"
                      className="w-full border border-[#747272] bg-gray-100 text-black rounded-[6px] px-3 py-2 placeholder:text-[#888] focus:outline-none"
                      required
                      readOnly
                    />
                  </div>

                  <div className="mb-3">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Upload Resume (PDF, DOCX only, max 5MB)
                    </label>
                    <input
                      id="resume-upload"
                      type="file"
                      accept=".pdf,.docx"
                      onChange={handleFileChange}
                      className={`w-full border bg-white text-black rounded-[6px] px-3 py-2 focus:outline-none ${
                        appFieldErrors.resume ? "border-red-500" : "border-[#747272]"
                      }`}
                      required
                    />
                    {appFieldErrors.resume && <p className="text-xs text-red-600 mt-1">{appFieldErrors.resume}</p>}
                  </div>

                  {status.message && (
                    <div className={`mb-3 text-sm ${status.type === "success" ? "text-green-600" : "text-red-600"}`}>
                      {status.message}
                    </div>
                  )}

                  <div className="text-center mt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="border border-[#b30d29] text-white bg-[#b30d29] hover:bg-[#9a0b23] transition-colors duration-200 px-5 py-2 rounded-[6px] font-medium cursor-pointer disabled:opacity-50"
                    >
                      {loading ? "Submitting..." : "Submit Application"}
                    </button>
                  </div>
                </form>
              ) : (
                /* General Contact Form */
                <form onSubmit={handleSubmit} noValidate>
                  {/* First + Last name row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                    <div>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        onBlur={() => handleBlur("firstName")}
                        maxLength={MAX_NAME_PART_LENGTH}
                        placeholder="First Name"
                        autoComplete="given-name"
                        aria-invalid={Boolean(fieldErrors.firstName)}
                        className={`w-full border bg-white text-black rounded-[6px] px-3 py-2 placeholder:text-[#888] focus:outline-none ${
                          fieldErrors.firstName ? "border-red-500 focus:border-red-500" : "border-[#747272] focus:border-[#747272]"
                        }`}
                        required
                      />
                      {fieldErrors.firstName && (
                        <p className="text-xs text-red-600 mt-1">{fieldErrors.firstName}</p>
                      )}
                    </div>
                    <div>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        onBlur={() => handleBlur("lastName")}
                        maxLength={MAX_NAME_PART_LENGTH}
                        placeholder="Last Name"
                        autoComplete="family-name"
                        aria-invalid={Boolean(fieldErrors.lastName)}
                        className={`w-full border bg-white text-black rounded-[6px] px-3 py-2 placeholder:text-[#888] focus:outline-none ${
                          fieldErrors.lastName ? "border-red-500 focus:border-red-500" : "border-[#747272] focus:border-[#747272]"
                        }`}
                        required
                      />
                      {fieldErrors.lastName && (
                        <p className="text-xs text-red-600 mt-1">{fieldErrors.lastName}</p>
                      )}
                    </div>
                  </div>

                  <div className="mb-3">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={() => handleBlur("email")}
                      placeholder="Email Address"
                      autoComplete="email"
                      aria-invalid={Boolean(fieldErrors.email)}
                      className={`w-full border bg-white text-black rounded-[6px] px-3 py-2 placeholder:text-[#888] focus:outline-none ${
                        fieldErrors.email ? "border-red-500 focus:border-red-500" : "border-[#747272] focus:border-[#747272]"
                      }`}
                      required
                    />
                    {fieldErrors.email && (
                      <p className="text-xs text-red-600 mt-1">{fieldErrors.email}</p>
                    )}
                  </div>

                  <div className="mb-3">
                    <PhoneCountryInput
                      variant="contact"
                      countryCode={formData.countryCode}
                      phone={formData.phone}
                      onCountryCodeChange={(nextCode, nextDigits) => {
                        setFormData((prev) => {
                          const updated = { ...prev, countryCode: nextCode, phone: nextDigits };
                          if (fieldErrors.phone) {
                            setFieldErrors((errs) => ({ ...errs, phone: validateContactField("phone", updated) }));
                          }
                          return updated;
                        });
                      }}
                      onPhoneChange={(digits) => {
                        setFormData((prev) => {
                          const updated = { ...prev, phone: digits };
                          if (fieldErrors.phone) {
                            setFieldErrors((errs) => ({ ...errs, phone: validateContactField("phone", updated) }));
                          }
                          return updated;
                        });
                      }}
                      onBlur={() => handleBlur("phone")}
                      error={fieldErrors.phone}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      maxLength={80}
                      placeholder="Service"
                      className="w-full border border-[#747272] bg-white text-black rounded-[6px] px-3 py-2 placeholder:text-[#888] focus:outline-none focus:border-[#747272]"
                    />
                  </div>

                  <div className="mb-3">
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={() => handleBlur("message")}
                      rows={4}
                      maxLength={MAX_MESSAGE_LENGTH}
                      placeholder="Write your message"
                      aria-invalid={Boolean(fieldErrors.message)}
                      className={`w-full border bg-white text-black rounded-[6px] px-3 py-2 placeholder:text-[#888] focus:outline-none resize-none ${
                        fieldErrors.message ? "border-red-500 focus:border-red-500" : "border-[#747272] focus:border-[#747272]"
                      }`}
                      required
                    />
                    {fieldErrors.message && (
                      <p className="text-xs text-red-600 mt-1">{fieldErrors.message}</p>
                    )}
                  </div>

                  {status.message && (
                    <div className={`mb-3 text-sm ${status.type === "success" ? "text-green-600" : "text-red-600"}`}>
                      {status.message}
                    </div>
                  )}

                  <div className="text-center mt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="border border-[#b30d29] text-white bg-[#b30d29] hover:bg-[#9a0b23] transition-colors duration-200 px-5 py-2 rounded-[6px] font-medium cursor-pointer disabled:opacity-50"
                    >
                      {loading ? "Sending..." : "Send Message"}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* ── MAP IMAGE ── */}
            <div className="w-full md:w-[calc(50%-16px)] text-center">
              <Image
                src="/assets/images/hero/map.png"
                alt="Map"
                width={600}
                height={400}
                className="w-full h-auto"
              />
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<RouteLoading title="Contact Us" />}>
      <ContactPageContent />
    </Suspense>
  );
}
