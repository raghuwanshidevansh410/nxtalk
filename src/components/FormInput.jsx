import { useState } from "react";

const COUNTRY_CODES = [
  { code: "+91", flag: "🇮🇳", name: "India" },
  { code: "+1",  flag: "🇺🇸", name: "USA" },
  { code: "+44", flag: "🇬🇧", name: "UK" },
  { code: "+61", flag: "🇦🇺", name: "Australia" },
  { code: "+971",flag: "🇦🇪", name: "UAE" },
  { code: "+92", flag: "🇵🇰", name: "Pakistan" },
  { code: "+880",flag: "🇧🇩", name: "Bangladesh" },
  { code: "+65", flag: "🇸🇬", name: "Singapore" },
  { code: "+60", flag: "🇲🇾", name: "Malaysia" },
  { code: "+49", flag: "🇩🇪", name: "Germany" },
  { code: "+33", flag: "🇫🇷", name: "France" },
  { code: "+81", flag: "🇯🇵", name: "Japan" },
  { code: "+86", flag: "🇨🇳", name: "China" },
  { code: "+55", flag: "🇧🇷", name: "Brazil" },
  { code: "+27", flag: "🇿🇦", name: "South Africa" },
];
// {values detection for the country}
function detectType(value) {
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "email";
  if (/^\+?[\d\s\-()]{7,15}$/.test(value)) return "phone";
  return null;
}


export function FormInput({
  label,
  type = "text",
  variant = "default",
  value,
  onChange,
  countryCode = "+91",
  onCountryChange,
  error,
  placeholder,
  onKeyDown,
}) {
  const [focused, setFocused] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const isPassword = type === "password";
  const detectedType = variant === "smart" ? detectType(value) : null;



//   {for the error or correctness of inputs colour}
  const borderColor = error
    ? "border-red-500"
    : (variant === "smart" && detectedType) || focused
    ? "border-[#00a884]"
    : "border-[#374248]";



  if (variant === "smart") {
    const SmartBadge = () => {
      if (!value) return null;
      if (detectedType === "email") return <span className="text-xs text-[#00a884] font-semibold">✓ Email detected</span>;
      if (detectedType === "phone") return <span className="text-xs text-[#00a884] font-semibold">✓ Phone detected</span>;
      return <span className="text-xs text-[#8696a0]">Keep typing...</span>;
    };

    return (
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between mb-0.5">
          <label className="text-[11px] font-semibold text-[#8696a0] uppercase tracking-widest">{label}</label>
          <SmartBadge />
        </div>
        <input
          type="text"
          value={value}
          onChange={onChange}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={`w-full py-3 px-4 bg-[#2a3942] border-[1.5px] ${borderColor} rounded-xl text-[#e9edef] text-[15px] outline-none transition-colors duration-200 placeholder-[#4a5a63]`}
        />
        {error && <span className="text-xs text-red-500 flex items-center gap-1">⚠ {error}</span>}
      </div>
    );
  }


//   {phone number part}
  if (variant === "phone") {
    return (
      <div className="flex flex-col gap-1">
        <label className="text-[11px] font-semibold text-[#8696a0] uppercase tracking-widest">{label}</label>
        <div className="flex gap-2">
          <select
            value={countryCode}
            onChange={onCountryChange}
            className="bg-[#2a3942] border-[1.5px] border-[#374248] focus:border-[#00a884] rounded-xl text-[#e9edef] text-[14px] outline-none px-2 py-3 cursor-pointer min-w-[90px] transition-colors duration-200"
          >
            {COUNTRY_CODES.map(({ code, flag }) => (
              <option key={code} value={code} className="bg-[#2a3942]">
                {flag} {code}
              </option>
            ))}
          </select>
          <input
            type="tel"
            value={value}
            onChange={onChange}
            onKeyDown={onKeyDown}
            placeholder={placeholder}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className={`flex-1 py-3 px-4 bg-[#2a3942] border-[1.5px] ${borderColor} rounded-xl text-[#e9edef] text-[15px] outline-none transition-colors duration-200 placeholder-[#4a5a63]`}
          />
        </div>
        {error && <span className="text-xs text-red-500 flex items-center gap-1">⚠ {error}</span>}
      </div>
    );
  }

//   {email part}
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[11px] font-semibold text-[#8696a0] uppercase tracking-widest">{label}</label>
      <div className="relative">
        <input
          type={isPassword && showPass ? "text" : type}
          value={value}
          onChange={onChange}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={`w-full py-3 px-4 ${isPassword ? "pr-11" : ""} bg-[#2a3942] border-[1.5px] ${borderColor} rounded-xl text-[#e9edef] text-[15px] outline-none transition-colors duration-200 placeholder-[#4a5a63]`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPass(!showPass)}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer text-[#8696a0] text-base p-1 leading-none"
          >
            {showPass ? "🙈" : "👁️"}
          </button>
        )}
      </div>
      {error && <span className="text-xs text-red-500 flex items-center gap-1">⚠ {error}</span>}
    </div>
  );
}