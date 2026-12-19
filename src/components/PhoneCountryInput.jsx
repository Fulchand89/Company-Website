"use client";

import {
  COUNTRY_CODES,
  DEFAULT_COUNTRY_CODE,
  getCountryCodeRule,
  sanitizePhoneDigits,
} from "@/lib/form-validation";

const VARIANT_CLASSES = {
  contact: {
    select:
      "w-[138px] sm:w-[170px] shrink-0 border bg-white text-black rounded-[6px] px-2.5 py-2 text-sm focus:outline-none cursor-pointer",
    input:
      "flex-1 min-w-0 border bg-white text-black rounded-[6px] px-3 py-2 placeholder:text-[#888] focus:outline-none",
    normalBorder: "border-[#747272] focus:border-[#747272]",
    errorBorder: "border-red-500 focus:border-red-500",
    errorText: "text-xs text-red-600 mt-1",
  },
  modal: {
    select:
      "w-[138px] sm:w-[170px] shrink-0 border bg-[#fafbfd] text-[#1e293b] rounded-xl px-2.5 py-2.5 text-sm focus:outline-none focus:ring-2 transition cursor-pointer",
    input:
      "flex-1 min-w-0 border bg-[#fafbfd] text-[#1e293b] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 transition",
    normalBorder: "border-gray-200 focus:ring-gray-500/20",
    errorBorder: "border-red-500 focus:ring-red-500/20",
    errorText: "text-xs text-red-600 mt-1",
  },
  dark: {
    select:
      "w-[142px] sm:w-[176px] shrink-0 border bg-[#111] text-white rounded-[8px] px-2.5 py-3 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#0d6efd] cursor-pointer",
    input:
      "flex-1 min-w-0 border bg-[#111] text-white rounded-[8px] px-4 py-3 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0d6efd] text-base",
    normalBorder: "border-slate-600",
    errorBorder: "border-red-500 focus:ring-red-500",
    errorText: "text-xs text-red-400 mt-1",
  },
};

export default function PhoneCountryInput({
  countryCode = DEFAULT_COUNTRY_CODE,
  phone = "",
  onCountryCodeChange,
  onPhoneChange,
  onBlur,
  error = "",
  variant = "contact",
  required = true,
  placeholder = "Phone Number",
}) {
  const styles = VARIANT_CLASSES[variant] || VARIANT_CLASSES.contact;
  const activeRule = getCountryCodeRule(countryCode);
  const borderClass = error ? styles.errorBorder : styles.normalBorder;

  const handleSelectChange = (e) => {
    const nextCode = e.target.value;
    const nextRule = getCountryCodeRule(nextCode);
    onCountryCodeChange(nextCode, sanitizePhoneDigits(phone, nextRule.maxDigits));
  };

  const handleInputChange = (e) => {
    const digitsOnly = sanitizePhoneDigits(e.target.value, activeRule.maxDigits);
    onPhoneChange(digitsOnly);
  };

  return (
    <div>
      <div className="flex gap-2">
        <select
          name="countryCode"
          value={activeRule.dialCode}
          onChange={handleSelectChange}
          aria-label="Country code"
          title={`${activeRule.name} (${activeRule.dialCode})`}
          className={`${styles.select} ${borderClass}`}
        >
          {COUNTRY_CODES.map((country) => (
            <option key={country.iso} value={country.dialCode}>
              {country.dialCode} {country.name}
            </option>
          ))}
        </select>

        <input
          type="tel"
          name="phone"
          inputMode="numeric"
          autoComplete="tel-national"
          value={phone}
          onChange={handleInputChange}
          onBlur={onBlur}
          maxLength={activeRule.maxDigits}
          placeholder={placeholder}
          aria-label="Phone Number"
          aria-invalid={Boolean(error)}
          className={`${styles.input} ${borderClass}`}
          required={required}
        />
      </div>
      {error && <p className={styles.errorText}>{error}</p>}
    </div>
  );
}
