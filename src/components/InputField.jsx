import React, { forwardRef } from "react";

const InputField = forwardRef(({ label, error, type = "text", className = "", placeholder, ...props }, ref) => {
  return (
    <div className="relative w-full mb-4">
      <input
        ref={ref}
        type={type}
        id={label.replace(/\s+/g, '-').toLowerCase()}
        className={`peer w-full bg-white/70 border ${
          error ? "border-red-400 focus:border-red-500 focus:ring-red-200" : "border-slate-200 focus:border-orange-400 focus:ring-orange-200"
        } rounded-xl px-4 pt-6 pb-2 text-base text-black placeholder-transparent focus:outline-none focus:ring-4 transition-all ${className}`}
        placeholder={placeholder || label}
        {...props}
      />
      <label
        htmlFor={label.replace(/\s+/g, '-').toLowerCase()}
        className={`absolute left-4 top-2 text-xs font-semibold ${
          error ? "text-red-500" : "text-slate-500 peer-focus:text-orange-500"
        } transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-xs pointer-events-none`}
      >
        {label}
      </label>
      {error && <p className="text-xs font-bold text-red-500 mt-1">{error}</p>}
    </div>
  );
});

InputField.displayName = "InputField";
export default InputField;