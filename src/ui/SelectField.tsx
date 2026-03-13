"use client";

import React from "react";

const selectBaseClass =
  "w-full rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-stone-800 transition focus:border-stone-500 focus:outline-none focus:ring-2 focus:ring-stone-400/20 dark:border-stone-600 dark:bg-stone-800/50 dark:text-stone-100 dark:focus:border-stone-500 focus:dark:ring-stone-500/20";
const labelClass =
  "mb-1.5 block text-sm font-medium text-stone-700 dark:text-stone-300";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "children"> {
  label?: string;
  options: SelectOption[];
  wrapperClassName?: string;
  hasError?: boolean;
  supportingText?: string;
}

export const SelectField: React.FC<SelectFieldProps> = ({
  label,
  options,
  wrapperClassName = "",
  hasError = false,
  supportingText,
  id,
  className,
  ...selectProps
}) => {
  const selectId =
    id || (label ? `${label.replace(/\s+/g, "-").toLowerCase()}-field` : undefined);

  return (
    <div className={`flex flex-col gap-0 ${wrapperClassName}`}>
      {label && (
        <label htmlFor={selectId} className={labelClass}>
          {label}
        </label>
      )}
      <select
        id={selectId}
        {...selectProps}
        className={`${selectBaseClass} ${hasError ? "border-red-500 dark:border-red-500" : ""} ${className ?? ""}`}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {hasError && supportingText && (
        <span className="mt-1 text-sm text-red-600 dark:text-red-400">
          {supportingText}
        </span>
      )}
    </div>
  );
};

export default SelectField;
