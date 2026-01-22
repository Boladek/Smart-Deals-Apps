import { Autocomplete, useLoadScript } from "@react-google-maps/api";
import { Controller } from "react-hook-form";
import { useRef } from "react";
import { BaseInput } from "./BaseInput";

const libraries = ["places"];

export const AddressAutocomplete = ({
    control,
    setValue,
    errors,
    addressName = "address",
    latName = "latitude",
    lngName = "longitude",
    label = "Business Address",
}) => {
    const inputRef = useRef(null);
    const autocompleteRef = useRef(null);

    // Load Google Maps Places API
    const { isLoaded } = useLoadScript({
        googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
        libraries,
    });

    const handlePlaceChanged = () => {
        const place = autocompleteRef.current.getPlace();

        if (!place || !place.geometry) return;

        const formatted = place.formatted_address;
        const lat = place.geometry.location.lat();
        const lng = place.geometry.location.lng();

        setValue(addressName, formatted);
        setValue(latName, lat);
        setValue(lngName, lng);
    };

    if (!isLoaded) {
        return (
            <BaseInput
                label={label}
                placeholder="Loading Google Maps..."
                disabled
            />
        );
    }

    return (
        <Controller
            name={addressName}
            control={control}
            rules={{ required: "Address is required" }}
            render={({ field }) => (
                <Autocomplete
                    onLoad={(autocomplete) =>
                        (autocompleteRef.current = autocomplete)
                    }
                    onPlaceChanged={handlePlaceChanged}
                >
                    <BaseInput
                        label={label}
                        {...field}
                        ref={(el) => {
                            field.ref(el);
                            inputRef.current = el;
                        }}
                        placeholder="Start typing your address..."
                        error={errors[addressName]}
                        errorText={errors[addressName]?.message}
                    />
                </Autocomplete>
            )}
        />
    );
};
