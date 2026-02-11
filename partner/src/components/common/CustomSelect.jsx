import Select from "react-select";
import { Controller } from "react-hook-form";

export const CustomSelect = ({
    label,
    id,
    options,
    control,
    name,
    error,
    errorText,
    rules,
    menuHeight = 200,
    ...rest
}) => {
    const customStyles = {
        control: (base, state) => ({
            ...base,
            minHeight: "56px",
            padding: "4px 8px",
            borderRadius: "8px",
            borderColor: state.isFocused ? "#e42026" : "#c4c4c4",
            boxShadow: state.isFocused ? "0 0 0 1px #e42026" : "none",
            "&:hover": {
                borderColor: "#e42026",
            },
        }),
        valueContainer: (base) => ({
            ...base,
            padding: "8px 12px",
        }),
        input: (base) => ({
            ...base,
            margin: 0,
            padding: 0,
        }),
        indicatorsContainer: (base) => ({
            ...base,
            paddingRight: "8px",
        }),
        placeholder: (base) => ({
            ...base,
            color: "#9e9e9e",
        }),
        option: (provided, state) => ({
            ...provided,
            backgroundColor: state.isFocused ? "#e42026" : "white",
            color: state.isFocused ? "#fff" : "#000",
            fontSize: "12px",
            padding: "5px",
        }),
        menuList: (provided) => ({
            ...provided,
            backgroundColor: "white",
            padding: 0,
            borderRadius: "8px",
            zIndex: 10,
        }),
    };

    return (
        <div className="w-full relative">
            {/* Floating Label */}
            {label && (
                <label
                    className="inline-block text-[#1E1E1E] text-xs font-light mb-1 absolute -top-2 left-2 px-1 bg-white z-10"
                    htmlFor={id}
                >
                    {label}
                </label>
            )}

            <Controller
                name={name}
                control={control}
                rules={rules}
                render={({ field }) => (
                    <Select
                        {...field}
                        {...rest}
                        id={id}
                        isSearchable={true}
                        isClearable={true}
                        options={options}
                        styles={customStyles}
                        classNamePrefix="react-select"
                        value={
                            options.find(
                                (option) => option.value === field.value,
                            ) || null
                        }
                        onChange={(selectedOption) => {
                            field.onChange(
                                selectedOption ? selectedOption.value : null,
                            );
                        }}
                    />
                )}
            />

            {error && errorText && (
                <p className="text-xs text-red-600 mt-1">{errorText}</p>
            )}
        </div>
    );
};
