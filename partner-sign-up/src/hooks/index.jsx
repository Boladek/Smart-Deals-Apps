import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import customAxios from "../helpers/customAxios";

export function useGetCountries() {
    return useQuery({
        queryKey: ["fetch-countries"],
        queryFn: () => customAxios.get("getAllCountry"),
        staleTime: Infinity,
        retry: 1,
    });
}

export function useGetStates(params) {
    return useQuery({
        queryKey: ["fetch-states", params.countryID],
        queryFn: () =>
            customAxios.get("/getState", {
                params,
            }),
        staleTime: Infinity,
        retry: 1,
        enabled: !!params.countryID,
    });
}

export function useGetCities(params) {
    return useQuery({
        queryKey: ["fetch-cities", params.stateID],
        queryFn: async () => {
            const res = await customAxios.get("/getCity", {
                params,
            });
            return res;
        },
        staleTime: Infinity,
        retry: 1,
        enabled: !!params.stateID,
    });
}

export function useGetLGAs(params) {
    return useQuery({
        queryKey: ["fetch-lgas", params.stateID],
        queryFn: () =>
            customAxios.get("/getLGA", {
                params,
            }),
        staleTime: Infinity,
        retry: 1,
        enabled: !!params.stateID,
    });
}

export function useGetAccountTypes() {
    return useQuery({
        queryKey: ["fetch-accounts"],
        queryFn: async () => {
            const res = await customAxios.get("/getOnboardAccountType");
            return res.data;
        },
        staleTime: Infinity,
        retry: 1,
    });
}

export function useGetRegion() {
    return useQuery({
        queryKey: ["fetch-regions"],
        queryFn: async () => {
            const res = await customAxios.get("/getRegion");
            return res;
        },
        staleTime: Infinity,
        retry: 1,
    });
}

export function useCheckIfEmailExists(params) {
    return useQuery({
        queryKey: [
            `check-username-${params.emailAddress}-${params.accountType}`,
            params,
        ],
        queryFn: async () => {
            const res = await customAxios.get("/customer/checkEmailAddress", {
                params,
            });
            return res;
        },
        staleTime: Infinity,
        retry: 1,
        enabled: !!params.emailAddress && !!params.accountType,
    });
}

export function useCheckIfUsernameExists(params) {
    return useQuery({
        queryKey: [
            `check-username-${params.username}-${params.accountType}`,
            params,
        ],
        queryFn: async () => {
            const res = await customAxios.get("/customer/checkUsername", {
                params,
            });
            return res;
        },
        staleTime: Infinity,
        retry: 1,
        enabled: !!params.username && !!params.accountType,
    });
}

export function useSendOtp() {
    return useMutation({
        mutationFn: async (payload) => {
            const res = await customAxios.post("/customer/send-otp", payload);
            return res.data;
        },
    });
}

export function useVerifyOtp() {
    return useMutation({
        mutationFn: async (payload) => {
            const res = await customAxios.post("/customer/verify-otp", payload);
            return res.data;
        },
    });
}

export function useDebounce(value, delay = 1000) {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => clearTimeout(handler);
    }, [value, delay]);

    return debouncedValue;
}

export const useUploadImage = () => {
    return useMutation({
        mutationFn: (body) =>
            customAxios.post("/customer/uploadImageToCloudinary", body, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            }),
    });
};

export function useCheckIfUsernameExistsPost() {
    return useMutation({
        mutationFn: async (params) => {
            const res = await customAxios.get("/customer/checkUsername", {
                params,
            });
            return res;
        },
        onError: (error) => {
            console.error("Error checking username:", error);
        },
        onSuccess: (data) => {
            console.log("Username check success:", data);
        },
    });
}

export function useCheckIfEmailExistsPost() {
    return useMutation({
        mutationFn: async (params) => {
            const res = await customAxios.get("/customer/checkEmailAddress", {
                params,
            });
            return res;
        },
        onError: (error) => {
            console.error("Error checking email:", error);
        },
        onSuccess: (data) => {
            console.log("Email check success:", data);
        },
    });
}
