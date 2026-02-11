import { useQuery, useMutation } from "react-query";
import customAxios from "../api/partnerHttpService";
import config from "../config";
import CryptoJS from "crypto-js";
import { getFormattedDateTime } from "../utils/helpers/functions";
import { toast } from "react-toastify";

export const useGetTransactionHistory = (params) => {
    return useQuery(
        [`get-transaction-history`, params],
        () => customAxios.get("/api/customer/getWalletReport", { params }),
        {
            select: (data) => data?.data,
            staleTime: Infinity,
            enabled: !!params.edate && !!params.sdate,
        },
    );
};

export const useGetTransactionStatement = () => {
    // return useQuery(
    //     [`get-transaction-statement`, params],
    //     () => customAxios.post("/api/buildAccountStatement", params),
    //     {
    //         select: (data) => data?.data,
    //         staleTime: Infinity,
    //         enabled: !!params.edate && !!params.sdate,
    //     },
    // );

    return useMutation({
        mutationFn: async (params) => {
            const res = await customAxios.post(
                "/api/buildAccountStatement",
                params,
            );
            return res.data;
        },
        onError: (error) => {
            console.error("Error checking username:", error);
        },
        onSuccess: (data) => {
            console.log("Username check success:", data);
        },
    });
};

export const useGetBanks = () => {
    return useQuery(
        [`get-transaction-banks`],
        () => customAxios.get("/api/customer/getBanks"),
        {
            select: (data) => data?.data,
            staleTime: Infinity,
        },
    );
};

export const useResolveBankDetails = (params) => {
    return useQuery(
        [`get-account-details`],
        () => customAxios.get("/api/customer/resolveBankAccount", { params }),
        {
            select: (data) => data?.data,
            staleTime: Infinity,
            enabled:
                !!params.accountNumber &&
                !!params.bankCode &&
                params.accountNumber.length === 10,
        },
    );
};

export const useGetTransferCharge = (params) => {
    return useQuery(
        [`get-transfer-charge`],
        () => customAxios.get("/api/customer/getTransferCharge", { params }),
        {
            select: (data) => data?.data,
            staleTime: Infinity,
        },
    );
};

export const useTransfer = () => {
    const secret = config().secrets.paymentSecret;
    const agency = config().secrets.agencyKey;

    const input = `${agency}:${secret}`; // Step 2: Combine
    const signature = CryptoJS.SHA512(input).toString();

    const apiBody = {
        secret,
        agency,
        signature,
        time: getFormattedDateTime(),
    };
    /*
    , {
                headers: {
                    sigma: paymentEncryption(apiBody),
                    zelda: signature,
                },
            }
    */

    return useMutation(
        (data) => customAxios.post("/api/customer/walletToBank", data),
        {
            onSuccess: (data) => {
                // console.log(data);
                return data;
            },
        },
    );
};

export const useGetBankBeneficiaries = () => {
    return useQuery(
        [`get-bank-beneficiaries`],
        () => customAxios.get("/api/customer/getBankDetails"),
        {
            select: (data) => data?.data?.data,
            staleTime: Infinity,
        },
    );
};

export const useGetWalletBeneficiaries = () => {
    return useQuery(
        [`get-wallet-beneficiaries`],
        () => customAxios.get("/api/customer/getWalletBeneficiary"),
        {
            select: (data) => data?.data?.data,
            staleTime: Infinity,
        },
    );
};

export const useGetTransferCategory = () => {
    return useQuery(
        [`get-transfer-category`],
        () => customAxios.get("/api/customer/getTransferCategory"),
        {
            select: (data) => data?.data?.data,
            staleTime: Infinity,
        },
    );
};

export const useCheckIfUsernameExists = () => {
    return useMutation({
        mutationFn: async (params) => {
            const res = await customAxios.get("/api/customer/getUserDetails", {
                params,
            });
            return res.data;
        },
        onError: (error) => {
            console.error("Error checking username:", error);
        },
        onSuccess: (data) => {
            console.log("Username check success:", data);
        },
    });
};


export const useGetUserInfo = () => {
    return useMutation({
        mutationFn: async (params) => {
            const res = await customAxios.get("/api/partner/fetchPartnerInfo");
            console.log(res.data)
            return res.data;
        },
        onError: (error) => {
            console.error("Error fetching info:", error);
        },
        onSuccess: (data) => {
            console.log("Info fetched successfully:", data);
        },
    });
};

export const useGetCharge = (params) => {
    return useMutation({
        mutationFn: async (params) => {
            const res = await customAxios.get(
                "/api/customer/getTransferCharge",
                { params },
            );
            return res.data;
        },
        onError: (error) => {
            console.error("Error checking username:", error);
        },
        onSuccess: (data) => {
            console.log("Username check success:", data);
        },
    });
};

export const useVerifyPin = () => {
    return useMutation({
        mutationFn: async (params) => {
            const res = await customAxios.post(
                "/api/customer/verifyPin",
                params,
            );
            return res.data;
        },
        onError: (error) => {
            console.error("Error checking username:", error);
        },
        onSuccess: (data) => {
            console.log("Username check success:", data);
        },
    });
};

export const useVerifyOTP = () => {
    return useMutation({
        mutationFn: async (params) => {
            const res = await customAxios.post(
                "/api/customer/verify-otp",
                params,
            );
            return res.data;
        },
        onError: (error) => {
            console.error("Error checking username:", error);
        },
        onSuccess: (data) => {
            console.log("Username check success:", data);
        },
    });
};

export const useSendOTP = () => {
    return useMutation({
        mutationFn: async (params) => {
            const res = await customAxios.post(
                "/api/customer/send-otp",
                params,
            );
            return res.data;
        },
        onError: (error) => {
            console.error("Error checking username:", error);
            // toast.error()
        },
        onSuccess: (data) => {
            toast.success(data.message || "OTP sent successfully");
        },
    });
};

export const useResendOTP = () => {
    return useMutation({
        mutationFn: async (params) => {
            const res = await customAxios.post(
                "/api/customer/resend-otp",
                params,
            );
            return res.data;
        },
        onError: (error) => {
            console.error("Error checking username:", error);
        },
        onSuccess: (data) => {
            toast.success(data.message || "OTP sent successfully");
        },
    });
};
