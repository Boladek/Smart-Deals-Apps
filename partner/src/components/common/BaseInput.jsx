import React, { useState } from "react";

export const BaseInput = React.forwardRef(
    (
        {
            label,
            id,
            handleChange,
            value,
            error,
            errorText,
            hasHint,
            hint,
            type = "text",
            canTogglePassword,
            onlyNumbers = false,
            ...rest
        },
        ref,
    ) => {
        const [showPassword, setShowPassword] = useState(false);

        const isPassword = type === "password";
        const inputType =
            isPassword && canTogglePassword
                ? showPassword
                    ? "text"
                    : "password"
                : type;

        const handleNumericChange = (e) => {
            const regex = /^[0-9]*$/; // Regex to allow only numbers
            if (regex.test(e.target.value) || e.target.value === "") {
                handleChange(e); // Only allow numbers or empty value
            }
        };

        return (
            <div className="w-full relative">
                {label && (
                    <label
                        className="inline-block text-[#1E1E1E] text-xs font-light mb-1 absolute -top-2 left-2 px-1 bg-white"
                        htmlFor={id}
                    >
                        {label}
                    </label>
                )}
                {hasHint && (
                    <p className="absolute top-0 right-0 text-right group">
                        <span className="cursor-pointer text-blue-900 text-sm">
                            &#9432;
                        </span>

                        <span className="absolute z-10 p-2 text-white bg-primary rounded-md -top-2 right-0 transform scale-0 group-hover:scale-100 origin-right transition-transform duration-200 text-tiny text-nowrap">
                            {hint}
                        </span>
                    </p>
                )}

                <input
                    className="disabled:opacity-75 disabled:text-gray-600 w-full px-3 py-4 text-black rounded-sm focus:outline-primary focus:border-primary font-light bg-white text-sm placeholder:text-[#BAC2D2] border border-[#D0D5DD]"
                    ref={ref}
                    id={id}
                    value={value}
                    onChange={onlyNumbers ? handleNumericChange : handleChange}
                    type={inputType}
                    {...rest}
                />

                {isPassword && canTogglePassword && (
                    <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute inset-y-0 right-3 flex items-center text-[11px] text-gray-500"
                    >
                        {showPassword ? "Hide" : "Show"}
                    </button>
                )}

                {error && errorText && (
                    <p className="text-xs text-red-600 mt-1">{errorText}</p>
                )}
            </div>
        );
    },
);

BaseInput.displayName = "NativeInput";
