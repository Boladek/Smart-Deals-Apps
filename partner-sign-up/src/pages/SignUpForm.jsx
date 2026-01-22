import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { BaseInput } from "../components/BaseInput";
import {
    useGetCities,
    useGetCountries,
    useGetRegion,
    useGetStates,
    useSendOtp,
    useCheckIfUsernameExistsPost,
    useCheckIfEmailExistsPost,
} from "../hooks";
import { CustomSelect } from "../components/CustomSelect";
import { BaseButton } from "../components/BaseButton";
import { BaseSelect } from "../components/BaseSelect";
import { LocationPicker } from "../components/LocationPicker";
import { VerifyOTP } from "../components/VerifyOTP";
import { Modal } from "../components/Modal";
import { hashPassword } from "../helpers/encryption";
import { ImageUploader } from "../components/ImageUploader";

// ✅ Password rules: min 8, one uppercase, one number, one special char
const passwordRules = {
    required: "Password is required",
    minLength: {
        value: 8,
        message: "Password must be at least 8 characters long",
    },
    validate: {
        hasUppercase: (value) =>
            /[A-Z]/.test(value) ||
            "Password must contain at least one uppercase letter",
        hasNumber: (value) =>
            /\d/.test(value) || "Password must contain at least one number",
        hasSpecial: (value) =>
            /[!@#$%^&*(),.?":{}|<>_\-\\[\]\/~`+=;]/.test(value) ||
            "Password must contain at least one special character",
    },
};

function RuleItem({ met, children }) {
    return (
        <li className="flex items-center gap-2 text-xs">
            <span
                className={[
                    "inline-flex h-4 w-4 items-center justify-center rounded-full border",
                    met
                        ? "border-green-500 bg-green-50 text-green-600"
                        : "border-gray-300 bg-white text-gray-400",
                ].join(" ")}
                aria-hidden="true"
            >
                {met ? (
                    <svg
                        viewBox="0 0 24 24"
                        className="h-3 w-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M20 6L9 17l-5-5"
                        />
                    </svg>
                ) : (
                    <svg
                        viewBox="0 0 24 24"
                        className="h-3 w-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6 12h12"
                        />
                    </svg>
                )}
            </span>
            <span className={met ? "text-green-700" : "text-gray-500"}>
                {children}
            </span>
        </li>
    );
}

function SignUpForm({ accountType, goBack }) {
    const isMember = accountType === "member";

    const [openModal, setOpenModal] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [formData, setFormData] = useState(null);

    const { mutateAsync } = useSendOtp();

    const [emailLoading, setEmailLoading] = useState(false);
    const [usernameLoading, setUsernameLoading] = useState(false);

    // ✅ Track validation state
    const [emailValidated, setEmailValidated] = useState(false);
    const [usernameValidated, setUsernameValidated] = useState(false);

    // ✅ Track which values were validated (so if user edits, we reset)
    const validatedEmailRef = useRef("");
    const validatedUsernameRef = useRef("");

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
        watch,
        setValue,
        control,
        clearErrors,
        setError,
        trigger,
    } = useForm({
        defaultValues: {
            username: "",
            partnerName: "",
            password: "",
            confirmPassword: "",
            emailAddress: "",
            phoneNumber: "",
            country: "",
            state: "",
            city: "",
            address: "",
            igHandle: "",
            tiktok: "",
            snapchat: "",
            twitterHandle: "",
            longitude: "",
            latitude: "",
            facebookHandle: "",
            website: "",
            discount: "",
            description: "",
            terms: "",
            region: "",
            firstName: "",
            lastName: "",
            middleName: "",
            partnerLogo: "",
        },
    });

    const watchCountry = watch("country");
    const watchCountryId = watch("countryId");
    const watchState = watch("state");
    const watchStateId = watch("stateId");
    const watchAddress = watch("address");
    const watchLatitude = watch("latitude");
    const watchLongitude = watch("longitude");
    const watchEmail = watch("emailAddress") || "";
    const watchUsername = watch("username") || "";
    const watchTerms = watch("terms") || "";
    const watchDescription = watch("description") || "";
    const watchRegion = watch("region");
    const watchPassword = watch("password") || "";

    // ✅ Password indicators
    const meetsMinLen = watchPassword.length >= 8;
    const meetsUpper = /[A-Z]/.test(watchPassword);
    const meetsNumber = /\d/.test(watchPassword);
    const meetsSpecial = /[!@#$%^&*(),.?":{}|<>_\-\\[\]\/~`+=;]/.test(
        watchPassword,
    );

    const { mutateAsync: checkEmail } = useCheckIfEmailExistsPost();
    const { mutateAsync: checkUsername } = useCheckIfUsernameExistsPost();

    // ✅ Reset validation flags if user edits value after validation
    useEffect(() => {
        const current = (watchEmail || "").trim();
        if (!current) {
            setEmailValidated(false);
            validatedEmailRef.current = "";
            return;
        }
        if (emailValidated && current !== validatedEmailRef.current) {
            setEmailValidated(false);
        }
    }, [watchEmail, emailValidated]);

    useEffect(() => {
        const current = (watchUsername || "").trim();
        if (!current) {
            setUsernameValidated(false);
            validatedUsernameRef.current = "";
            return;
        }
        if (usernameValidated && current !== validatedUsernameRef.current) {
            setUsernameValidated(false);
        }
    }, [watchUsername, usernameValidated]);

    const handleEmailCheck = async () => {
        const emailToValidate = (watchEmail || "").trim();
        if (!emailToValidate) return;

        setEmailLoading(true);
        try {
            const res = await checkEmail({
                emailAddress: emailToValidate,
                accountType,
            });

            // ✅ mark validated
            setEmailValidated(true);
            validatedEmailRef.current = emailToValidate;

            clearErrors("emailAddress");
            alert(res.message);
        } catch (error) {
            setEmailValidated(false);
            validatedEmailRef.current = "";

            setError("emailAddress", {
                type: "server",
                message:
                    error.response?.data?.message ||
                    "Unable to verify email, please try again.",
            });
        } finally {
            setEmailLoading(false);
        }
    };

    const handleUsernameCheck = async () => {
        const usernameToValidate = (watchUsername || "").trim();
        if (!usernameToValidate) return;

        setUsernameLoading(true);
        try {
            const res = await checkUsername({
                username: usernameToValidate,
                accountType,
            });

            // ✅ mark validated
            setUsernameValidated(true);
            validatedUsernameRef.current = usernameToValidate;

            clearErrors("username");
            alert(res.message);
        } catch (error) {
            setUsernameValidated(false);
            validatedUsernameRef.current = "";

            setError("username", {
                type: "server",
                message:
                    error.response?.data?.message ||
                    "Unable to verify username, please try again.",
            });
        } finally {
            setUsernameLoading(false);
        }
    };

    const { data: regions = [] } = useGetRegion();
    const { data: countries = [], isLoading: gettingCountries } =
        useGetCountries();
    const { data: states, isLoading: gettingStates } = useGetStates({
        countryID: watchCountryId,
    });
    const { isLoading: gettingCities, data: cities } = useGetCities({
        stateID: watchStateId,
    });

    const onSubmit = async (data) => {
        try {
            // ✅ If not validated yet, validate on submit (and stop if it fails)
            if (!usernameValidated) {
                await handleUsernameCheck();
                // If still not validated, stop submit
                if (!validatedUsernameRef.current) return;
            }

            if (!emailValidated) {
                await handleEmailCheck();
                if (!validatedEmailRef.current) return;
            }

            const formBody = {
                ...data,
                stateID: data.stateId,
                password: hashPassword({
                    username: data.username,
                    password: data.password,
                }).finalHash,
                password_: hashPassword({
                    username: data.username,
                    password: data.password,
                }).passwordHash,
                longitude: String(data.longitude),
                latitude: String(data.latitude),
                accountType,
            };

            await mutateAsync({
                emailAddress: formBody.emailAddress,
                fullName: `${data.firstName} ${data.lastName}`,
                accountType,
                username: data.username,
                phoneNumber: data.phoneNumber,
            });

            setFormData(formBody);
            setOpenModal(true);
        } catch (error) {
            console.error("Error submitting form:", error);
            alert(error.response?.data?.message || "An error occurred");
        }
    };

    const handleSuccessClose = () => {
        reset();
        setShowSuccess(false);
        window.location.reload();
    };

    useEffect(() => {
        if (watchState && states?.length > 0) {
            setValue(
                "stateId",
                states?.find((item) => item.name === watchState)?.ID,
            );
        }
    }, [setValue, watchState, states]);

    useEffect(() => {
        if (watchCountry && countries?.length > 0) {
            setValue(
                "countryId",
                countries?.find((item) => item.name === watchCountry)?.ID,
            );
        }
    }, [setValue, watchCountry, countries]);

    return (
        <div className="max-w-xl mx-auto md:p-6 p-4">
            <button
                type="button"
                onClick={goBack}
                className="inline-flex items-center gap-2 mb-6 text-sm font-semibold text-gray-700 transition hover:text-primary"
            >
                <span className="grid h-9 w-9 place-items-center rounded-full border border-gray-200 bg-white shadow-sm transition hover:bg-primary hover:text-white">
                    <svg
                        className="h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15 19l-7-7 7-7"
                        />
                    </svg>
                </span>
                Back to account types
            </button>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {!isMember && (
                        <div className="md:col-span-2">
                            <BaseInput
                                label="Business Name"
                                {...register("partnerName", {
                                    required: "Business name is required",
                                })}
                                error={errors.partnerName}
                                errorText={errors.partnerName?.message}
                            />
                        </div>
                    )}

                    {/* Username */}
                    <div className="relative">
                        <BaseInput
                            label="Username"
                            {...register("username", {
                                required: "Username is required",
                            })}
                            error={errors.username}
                            errorText={errors.username?.message}
                        />

                        <button
                            type="button"
                            onClick={handleUsernameCheck}
                            disabled={usernameLoading}
                            className={[
                                "absolute right-2 top-0 mt-2 px-3 py-2 text-xs rounded-sm text-white",
                                usernameValidated
                                    ? "bg-green-600"
                                    : "bg-primary",
                                usernameLoading
                                    ? "opacity-70 cursor-not-allowed"
                                    : "cursor-pointer",
                            ].join(" ")}
                        >
                            {usernameLoading
                                ? "Verifying..."
                                : usernameValidated
                                  ? "Verified ✓"
                                  : "Verify"}
                        </button>
                    </div>

                    <BaseInput
                        label="First Name"
                        {...register("firstName", {
                            required: "First name is required",
                        })}
                        error={errors.firstName}
                        errorText={errors.firstName?.message}
                    />

                    <BaseInput
                        label="Middle Name"
                        {...register("middleName", {
                            required: "Middle name is required",
                        })}
                        error={errors.middleName}
                        errorText={errors.middleName?.message}
                    />

                    <BaseInput
                        label="Last Name"
                        {...register("lastName", {
                            required: "Last name is required",
                        })}
                        error={errors.lastName}
                        errorText={errors.lastName?.message}
                    />

                    <BaseInput
                        label="Phone Number"
                        {...register("phoneNumber", {
                            required: "Phone number is required",
                        })}
                        error={errors.phoneNumber}
                        errorText={errors.phoneNumber?.message}
                    />

                    {/* Email */}
                    <div className="relative">
                        <BaseInput
                            label="Email Address"
                            {...register("emailAddress", {
                                required: "Email is required",
                            })}
                            error={errors.emailAddress}
                            errorText={errors.emailAddress?.message}
                        />

                        <button
                            type="button"
                            onClick={handleEmailCheck}
                            disabled={emailLoading}
                            className={[
                                "absolute right-2 top-0 mt-2 px-3 py-2 text-xs rounded-sm text-white",
                                emailValidated ? "bg-green-600" : "bg-primary",
                                emailLoading
                                    ? "opacity-70 cursor-not-allowed"
                                    : "cursor-pointer",
                            ].join(" ")}
                        >
                            {emailLoading
                                ? "Verifying..."
                                : emailValidated
                                  ? "Verified ✓"
                                  : "Verify"}
                        </button>
                    </div>

                    <BaseSelect
                        label="Region"
                        {...register("region", {
                            required: "Region is required",
                        })}
                        error={errors.region}
                        errorText={errors.region?.message}
                    >
                        <option value=""></option>
                        {regions.map((item) => (
                            <option
                                key={item.short_name}
                                value={item.short_name}
                            >
                                {item.name}
                            </option>
                        ))}
                    </BaseSelect>

                    <CustomSelect
                        label="Country"
                        name="country"
                        id="country"
                        control={control}
                        options={
                            countries?.map((item) => ({
                                value: item.name,
                                label: item.name,
                            })) ?? []
                        }
                        error={!!errors.country}
                        errorText={errors.country?.message}
                        rules={{ required: "Country is required" }}
                        isLoading={gettingCountries}
                    />

                    <CustomSelect
                        label="State"
                        name="state"
                        id="state"
                        control={control}
                        options={
                            states?.map((item) => ({
                                value: item.name,
                                label: item.name,
                            })) ?? []
                        }
                        isLoading={gettingStates}
                        error={!!errors.state}
                        errorText={errors.state?.message}
                        rules={{ required: "State is Required" }}
                    />

                    <CustomSelect
                        label="City"
                        name="city"
                        id="city"
                        control={control}
                        options={
                            cities?.map((item) => ({
                                value: item.name,
                                label: item.name,
                            })) ?? []
                        }
                        error={!!errors.city}
                        errorText={errors.city?.message}
                        rules={{ required: "City is required" }}
                        isLoading={gettingCities}
                    />

                    {/* Social */}
                    <BaseInput
                        label="IG Handle (Optional)"
                        {...register("igHandle")}
                    />
                    <BaseInput
                        label="TikTok (Optional)"
                        {...register("tiktok")}
                    />
                    <BaseInput
                        label="Snapchat (Optional)"
                        {...register("snapchat")}
                    />
                    <BaseInput
                        label="Twitter Handle (Optional)"
                        {...register("twitterHandle")}
                    />

                    {!isMember && (
                        <BaseInput
                            label="Facebook Handle (Optional)"
                            {...register("facebookHandle")}
                        />
                    )}
                    {!isMember && (
                        <BaseInput
                            label="Website (Optional)"
                            {...register("website")}
                        />
                    )}

                    {accountType === "partner" && (
                        <>
                            <div className="col-span-1 md:col-span-2">
                                <BaseInput
                                    label="Terms (criteria for discount claim)"
                                    {...register("terms", {
                                        required: "Terms is required",
                                    })}
                                    error={errors.terms}
                                    errorText={errors.terms?.message}
                                    maxLength={100}
                                />
                                <p className="mt-1 text-xs text-primary">
                                    {watchTerms.length} of 100 characters
                                </p>
                            </div>

                            <div className="col-span-1 md:col-span-2">
                                <BaseInput
                                    label="Discount (%)"
                                    type="number"
                                    step="any"
                                    {...register("discount", {
                                        required: "Discount is required",
                                        min: {
                                            value: 0,
                                            message:
                                                "Discount must be at least 0%",
                                        },
                                        max: {
                                            value: 60,
                                            message:
                                                "Discount cannot be more than 60%",
                                        },
                                    })}
                                    error={errors.discount}
                                    errorText={errors.discount?.message}
                                    max={60}
                                    min={0}
                                />
                                <p className="mt-1 text-xs text-primary">
                                    Numbers only. e.g 10
                                </p>
                            </div>
                        </>
                    )}

                    {!isMember && (
                        <div className="md:col-span-2">
                            <BaseInput
                                label="Description (describe your business)"
                                {...register("description")}
                                error={errors.description}
                                errorText={errors.description?.message}
                                maxLength={200}
                            />
                            <p className="mt-1 text-xs text-primary">
                                {watchDescription.length} of 200 characters
                            </p>
                        </div>
                    )}

                    <div className="md:col-span-2">
                        <LocationPicker
                            control={control}
                            setValue={setValue}
                            errors={errors}
                            addressName="address"
                            latName="latitude"
                            lngName="longitude"
                            label={
                                isMember ? "Home Address" : "Business Address"
                            }
                            addressValue={watchAddress}
                            latValue={watchLatitude}
                            lngValue={watchLongitude}
                        />
                    </div>

                    {!isMember && (
                        <div className="md:col-span-2">
                            <ImageUploader
                                label="Business Logo"
                                name="partnerLogo"
                                onChange={(arg) => {
                                    setValue("partnerLogo", arg);
                                    trigger("partnerLogo");
                                }}
                                username={watchUsername}
                                usernameValidated={usernameValidated}
                                region={watchRegion}
                                control={control}
                                error={errors.partnerLogo?.message}
                                required={true}
                            />
                        </div>
                    )}

                    {/* Password + live rules */}
                    <div className="col-span-1">
                        <BaseInput
                            type="password"
                            label="Password"
                            canTogglePassword
                            {...register("password", passwordRules)}
                            error={errors.password}
                            errorText={errors.password?.message}
                        />

                        <div className="mt-2">
                            <p className="text-xs font-semibold text-gray-700 mb-2">
                                Password must include:
                            </p>
                            <ul className="grid gap-1">
                                <RuleItem met={meetsMinLen}>
                                    At least 8 characters
                                </RuleItem>
                                <RuleItem met={meetsUpper}>
                                    One uppercase letter (A–Z)
                                </RuleItem>
                                <RuleItem met={meetsNumber}>
                                    One number (0–9)
                                </RuleItem>
                                <RuleItem met={meetsSpecial}>
                                    One special character (e.g. !@#$)
                                </RuleItem>
                            </ul>
                        </div>
                    </div>

                    <BaseInput
                        type="password"
                        label="Confirm Password"
                        canTogglePassword
                        {...register("confirmPassword", {
                            required: "Confirmation password is required",
                            validate: (value) =>
                                value === watchPassword ||
                                "Passwords do not match",
                        })}
                        error={errors.confirmPassword}
                        errorText={errors.confirmPassword?.message}
                    />
                </div>

                <BaseButton
                    type="submit"
                    disabled={isSubmitting}
                    loading={isSubmitting}
                    className="capitalize"
                >
                    {isSubmitting ? "Submitting..." : "Sign Up"}
                </BaseButton>
            </form>

            {showSuccess && (
                <div
                    className="fixed inset-0 flex items-center justify-center bg-black/40"
                    style={{ zIndex: 9999 }}
                >
                    <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm">
                        <h3 className="text-lg font-semibold mb-2">Success</h3>
                        <p className="text-sm text-gray-700 mb-4">
                            Customer has been onboarded successfully.
                        </p>
                        <BaseButton onClick={handleSuccessClose}>
                            Close
                        </BaseButton>
                    </div>
                </div>
            )}

            {openModal && (
                <Modal
                    handleClose={() => setOpenModal(false)}
                    title="Verify OTP"
                >
                    <VerifyOTP
                        handleClose={() => {
                            setOpenModal(false);
                            setShowSuccess(true);
                        }}
                        formData={formData}
                    />
                </Modal>
            )}
        </div>
    );
}

export default SignUpForm;
