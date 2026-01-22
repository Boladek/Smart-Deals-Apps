// import { useEffect, useState } from "react";
// import { GoogleMap, MarkerF, useLoadScript } from "@react-google-maps/api";
// import { Controller } from "react-hook-form";
// import { BaseInput } from "./BaseInput";

// const libraries = ["places"];

// const containerStyle = {
//     width: "100%",
//     height: "260px",
// };

// const defaultCenter = { lat: 6.5244, lng: 3.3792 }; // Lagos as default

// export const AddressMapPicker = ({
//     control,
//     setValue,
//     errors,
//     addressName = "address",
//     latName = "latitude",
//     lngName = "longitude",
//     label = "Business Address",
//     latValue,
//     lngValue,
// }) => {
//     const [markerPosition, setMarkerPosition] = useState(null);

//     const { isLoaded } = useLoadScript({
//         googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
//         libraries,
//     });

//     // Initialize marker from existing lat/lng (if available)
//     useEffect(() => {
//         if (
//             latValue !== undefined &&
//             latValue !== null &&
//             lngValue !== undefined &&
//             lngValue !== null &&
//             latValue !== "" &&
//             lngValue !== ""
//         ) {
//             const latNum = Number(latValue);
//             const lngNum = Number(lngValue);
//             if (!isNaN(latNum) && !isNaN(lngNum)) {
//                 setMarkerPosition({ lat: latNum, lng: lngNum });
//             }
//         }
//     }, [latValue, lngValue]);

//     const handleLocationSelect = (lat, lng) => {
//         const position = { lat, lng };
//         setMarkerPosition(position);

//         // Update lat/lng in form
//         setValue(latName, lat);
//         setValue(lngName, lng);

//         // Reverse geocode for address
//         if (window.google && window.google.maps) {
//             const geocoder = new window.google.maps.Geocoder();
//             geocoder.geocode({ location: position }, (results, status) => {
//                 if (status === "OK" && results && results[0]) {
//                     const formatted = results[0].formatted_address;
//                     setValue(addressName, formatted);
//                 }
//             });
//         }
//     };

//     const handleMapClick = (e) => {
//         const lat = e.latLng.lat();
//         const lng = e.latLng.lng();
//         handleLocationSelect(lat, lng);
//     };

//     const handleMarkerDragEnd = (e) => {
//         const lat = e.latLng.lat();
//         const lng = e.latLng.lng();
//         handleLocationSelect(lat, lng);
//     };

//     if (!isLoaded) {
//         return (
//             <BaseInput label={label} placeholder="Loading map..." disabled />
//         );
//     }

//     const center = markerPosition || defaultCenter;

//     return (
//         <div className="w-full space-y-2">
//             {/* Address field controlled by RHF */}
//             <Controller
//                 name={addressName}
//                 control={control}
//                 rules={{ required: "Address is required" }}
//                 render={({ field }) => (
//                     <BaseInput
//                         label={label}
//                         {...field}
//                         placeholder="Search or pick on map..."
//                         error={errors[addressName]}
//                         errorText={errors[addressName]?.message}
//                     />
//                 )}
//             />

//             <div className="border border-[#D0D5DD] rounded-md overflow-hidden">
//                 <GoogleMap
//                     mapContainerStyle={containerStyle}
//                     center={center}
//                     zoom={15}
//                     onClick={handleMapClick}
//                 >
//                     {markerPosition && (
//                         <MarkerF
//                             position={markerPosition}
//                             draggable
//                             onDragEnd={handleMarkerDragEnd}
//                         />
//                     )}
//                 </GoogleMap>
//             </div>

//             <p className="text-[11px] text-gray-500">
//                 Tip: Click anywhere on the map or drag the marker to set your
//                 exact location.
//             </p>
//         </div>
//     );
// };

import { useEffect, useRef, useState } from "react";
import { GoogleMap, MarkerF, useLoadScript } from "@react-google-maps/api";
import { Controller } from "react-hook-form";
import { BaseInput } from "./BaseInput";

const libraries = ["places"];

const containerStyle = {
    width: "100%",
    height: "260px",
};

const defaultCenter = { lat: 6.5244, lng: 3.3792 }; // Lagos default

export const AddressMapPicker = ({
    control,
    setValue,
    errors,
    addressName = "address",
    latName = "latitude",
    lngName = "longitude",
    label = "Business Address",
    addressValue,
    latValue,
    lngValue,
}) => {
    const [markerPosition, setMarkerPosition] = useState(null);
    const [debouncedAddress, setDebouncedAddress] = useState(
        addressValue || ""
    );
    const lastGeocodedRef = useRef("");

    const { isLoaded } = useLoadScript({
        googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
        libraries,
    });

    // Sync local marker position with existing lat/lng values from form
    useEffect(() => {
        if (
            latValue !== undefined &&
            latValue !== null &&
            lngValue !== undefined &&
            lngValue !== null &&
            latValue !== "" &&
            lngValue !== ""
        ) {
            const latNum = Number(latValue);
            const lngNum = Number(lngValue);
            if (!isNaN(latNum) && !isNaN(lngNum)) {
                setMarkerPosition({ lat: latNum, lng: lngNum });
            }
        }
    }, [latValue, lngValue]);

    // Debounce addressValue (1s after user stops typing)
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedAddress(addressValue || "");
        }, 1000);

        return () => clearTimeout(handler);
    }, [addressValue]);

    const handleLocationSelect = (lat, lng) => {
        const position = { lat, lng };
        setMarkerPosition(position);

        // Update lat/lng in form
        setValue(latName, lat);
        setValue(lngName, lng);

        // Reverse geocode for address from coordinates
        if (window.google && window.google.maps) {
            const geocoder = new window.google.maps.Geocoder();
            geocoder.geocode({ location: position }, (results, status) => {
                if (status === "OK" && results && results[0]) {
                    const formatted = results[0].formatted_address;
                    lastGeocodedRef.current = formatted;
                    setValue(addressName, formatted);
                }
            });
        }
    };

    const geocodeFromAddress = (address) => {
        if (!address || !window.google || !window.google.maps) return;

        // Avoid geocoding repeatedly for the same formatted address
        if (address === lastGeocodedRef.current) return;

        const geocoder = new window.google.maps.Geocoder();
        geocoder.geocode({ address }, (results, status) => {
            if (status === "OK" && results && results[0]) {
                const res = results[0];
                const formatted = res.formatted_address;
                const location = res.geometry.location;
                const lat = location.lat();
                const lng = location.lng();

                lastGeocodedRef.current = formatted;

                setMarkerPosition({ lat, lng });
                setValue(addressName, formatted);
                setValue(latName, lat);
                setValue(lngName, lng);
            }
        });
    };

    // When user *types* address and pauses for 1s → geocode
    useEffect(() => {
        if (!debouncedAddress) {
            // if cleared, you might want to clear marker/coords too (optional)
            return;
        }

        geocodeFromAddress(debouncedAddress);
    }, [debouncedAddress]);

    const handleMapClick = (e) => {
        const lat = e.latLng.lat();
        const lng = e.latLng.lng();
        handleLocationSelect(lat, lng);
    };

    const handleMarkerDragEnd = (e) => {
        const lat = e.latLng.lat();
        const lng = e.latLng.lng();
        handleLocationSelect(lat, lng);
    };

    if (!isLoaded) {
        return (
            <BaseInput label={label} placeholder="Loading map..." disabled />
        );
    }

    const center = markerPosition || defaultCenter;

    return (
        <div className="w-full space-y-2">
            {/* Address input controlled by RHF */}
            <Controller
                name={addressName}
                control={control}
                rules={{ required: "Address is required" }}
                render={({ field }) => (
                    <BaseInput
                        label={label}
                        {...field}
                        placeholder="Type address or click on map..."
                        error={errors[addressName]}
                        errorText={errors[addressName]?.message}
                    />
                )}
            />

            <div className="border border-[#D0D5DD] rounded-md overflow-hidden">
                <GoogleMap
                    mapContainerStyle={containerStyle}
                    center={center}
                    zoom={15}
                    onClick={handleMapClick}
                >
                    {markerPosition && (
                        <MarkerF
                            position={markerPosition}
                            draggable
                            onDragEnd={handleMarkerDragEnd}
                        />
                    )}
                </GoogleMap>
            </div>

            <p className="text-[11px] text-gray-500">
                You can either type your address (we’ll find it) or click/drag
                the marker on the map to set your exact location.
            </p>
        </div>
    );
};
