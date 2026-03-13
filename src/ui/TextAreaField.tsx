"use client";

import React from "react";

const textareaBaseClass =
  "w-full resize-none rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-stone-800 placeholder-stone-400 transition focus:border-stone-500 focus:outline-none focus:ring-2 focus:ring-stone-400/20 dark:border-stone-600 dark:bg-stone-800/50 dark:text-stone-100 dark:placeholder-stone-500 dark:focus:border-stone-500 focus:dark:ring-stone-500/20";
const labelClass =
  "mb-1.5 block text-sm font-medium text-stone-700 dark:text-stone-300";

interface TextAreaFieldProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  wrapperClassName?: string;
  hasError?: boolean;
  supportingText?: string;
}

export const TextAreaField: React.FC<TextAreaFieldProps> = ({
  label,
  wrapperClassName = "",
  hasError = false,
  supportingText,
  id,
  className,
  ...textareaProps
}) => {
  const textareaId =
    id || (label ? `${label.replace(/\s+/g, "-").toLowerCase()}-field` : undefined);

  return (
    <div className={`flex flex-col gap-0 ${wrapperClassName}`}>
      {label && (
        <label htmlFor={textareaId} className={labelClass}>
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        {...textareaProps}
        className={`${textareaBaseClass} ${hasError ? "border-red-500 dark:border-red-500" : ""} ${className ?? ""}`}
      />
      {hasError && supportingText && (
        <span className="mt-1 text-sm text-red-600 dark:text-red-400">
          {supportingText}
        </span>
      )}
    </div>
  );
};

export default TextAreaField;
