"use client";

import React from "react";

const inputBaseClass =
  "w-full rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-stone-800 placeholder-stone-400 transition focus:border-stone-500 focus:outline-none focus:ring-2 focus:ring-stone-400/20 dark:border-stone-600 dark:bg-stone-800/50 dark:text-stone-100 dark:placeholder-stone-500 dark:focus:border-stone-500 focus:dark:ring-stone-500/20";
const labelClass =
  "mb-1.5 block text-sm font-medium text-stone-700 dark:text-stone-300";

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
  label?: string;
  wrapperClassName?: string;
  inputClassName?: string;
  hasError?: boolean;
  supportingText?: string;
  onlyDigits?: boolean;
}

export const InputField: React.FC<InputFieldProps> = ({
  icon,
  label,
  wrapperClassName = "",
  inputClassName = "",
  hasError = false,
  supportingText,
  id,
  onlyDigits,
  className,
  ...inputProps
}) => {
  const { onChange, inputMode, pattern, ...restProps } = inputProps;
  const inputId =
    id || (label ? `${label.replace(/\s+/g, "-").toLowerCase()}-field` : undefined);

  const handleChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
    let value = event.target.value;
    if (onlyDigits) {
      value = value.replace(/\D/g, "");
      event.target.value = value;
    }
    onChange?.(event);
  };

  return (
    <div className={`flex flex-col gap-0 ${wrapperClassName}`}>
      {label && (
        <label htmlFor={inputId} className={labelClass}>
          {label}
        </label>
      )}
      <div className="relative flex w-full items-center">
        {icon && (
          <span className="pointer-events-none absolute left-3 flex items-center text-stone-400">
            {icon}
          </span>
        )}
        <input
          id={inputId}
          {...restProps}
          type={restProps.type || "text"}
          inputMode={onlyDigits ? "numeric" : inputMode}
          pattern={onlyDigits ? "\\d*" : pattern}
          onChange={handleChange}
          className={`${inputBaseClass} ${hasError ? "border-red-500 dark:border-red-500" : ""} ${icon ? "pl-10" : ""} ${inputClassName}`}
        />
      </div>
      {hasError && supportingText && (
        <span className="mt-1 text-sm text-red-600 dark:text-red-400">
          {supportingText}
        </span>
      )}
    </div>
  );
};

export default InputField;
