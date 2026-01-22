import { useState } from "react";
import { Controller } from "react-hook-form";
import { FaCloudUploadAlt } from "react-icons/fa";
import { ImSpinner2 } from "react-icons/im";
import { useUploadImage } from "../hooks";

export function ImageUploader({
    label,
    name,
    control,
    error,
    required = false,
    onChange,
    defaultValue = "",
    username = "",
    region = "",
    usernameValidated = false, // ✅ NEW
}) {
    const { mutateAsync, isPending } = useUploadImage();
    const [imageUrl, setImageUrl] = useState(defaultValue || "");
    const [uploadError, setUploadError] = useState("");

    const setAndToastError = (message) => {
        setUploadError(message);
        alert(message); // you can replace with toast if you want
    };

    // ✅ This runs BEFORE file-picker opens
    const handleUploadClick = (e) => {
        setUploadError("");

        if (!region) {
            e.preventDefault();
            e.stopPropagation();
            setAndToastError("select region");
            return;
        }

        // rule: username must exist AND be verified
        if (!username || !usernameValidated) {
            e.preventDefault();
            e.stopPropagation();
            setAndToastError("verify username");
            return;
        }
    };

    const handleFileChange = async (e, fieldOnChange) => {
        setUploadError("");

        const file = e.target.files?.[0];
        if (!file) return;

        const fd = new FormData();
        fd.append("files", file);
        fd.append("username", username);
        fd.append("region", region);

        try {
            const res = await mutateAsync(fd);

            if (res?.data) {
                setImageUrl(res.data); // Preview
                fieldOnChange(res.data); // RHF field
                onChange?.(res.data); // optional external callback
            } else {
                throw new Error("Upload failed");
            }
        } catch (err) {
            console.error(err);
            setUploadError("Failed to upload image.");
        } finally {
            // allow re-uploading same file by resetting input value
            e.target.value = "";
        }
    };

    return (
        <div>
            <p className="inline-block text-[#1E1E1E] text-sm font-semibold mb-1">
                {label}
            </p>

            <Controller
                control={control}
                name={name}
                defaultValue={defaultValue}
                rules={{ required: required ? "Image is required" : false }}
                render={({ field }) => (
                    <label
                        htmlFor={name}
                        onClick={handleUploadClick} // ✅ IMPORTANT
                        className={[
                            "flex items-center justify-center border-2 border-dashed rounded-lg p-4 cursor-pointer transition-colors duration-200",
                            uploadError || error
                                ? "border-red-400 hover:border-red-500"
                                : "border-gray-300 hover:border-primary/75",
                            isPending ? "opacity-70 cursor-not-allowed" : "",
                        ].join(" ")}
                    >
                        <input
                            type="file"
                            id={name}
                            accept="image/*"
                            disabled={isPending}
                            onChange={(e) =>
                                handleFileChange(e, field.onChange)
                            }
                            className="hidden"
                        />

                        <div className="flex items-center gap-2 text-primary">
                            {isPending ? (
                                <ImSpinner2 className="animate-spin text-xl text-blue-500" />
                            ) : (
                                <FaCloudUploadAlt className="text-xl text-primary/75" />
                            )}

                            <span className="text-sm font-medium">
                                {isPending
                                    ? "Uploading..."
                                    : "Click to upload an image"}
                            </span>
                        </div>
                    </label>
                )}
            />

            {/* Preview */}
            {imageUrl && (
                <div className="mt-2">
                    <img
                        src={imageUrl}
                        alt="Preview"
                        className="h-20 object-cover rounded shadow"
                    />
                </div>
            )}

            {/* Errors */}
            {(uploadError || error) && (
                <p className="text-sm text-red-600 mt-1">
                    {uploadError || error}
                </p>
            )}
        </div>
    );
}
