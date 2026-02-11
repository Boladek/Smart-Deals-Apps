import { useMemo, useState } from "react";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import { CircularProgress, Typography } from "@mui/material";
import { useCountdown } from "../../../../hooks/useCoundown";
import { addSeconds, hashStuff } from "../../../../utils/helpers/functions";
import { useSelector } from "react-redux";
import {
    useResendOTP,
    useTransfer,
    useVerifyOTP,
    useVerifyPin,
    useGetUserInfo,
} from "../../../../hooks/useTransferHooks";
import { toast } from "react-toastify";
import { BaseInput } from "../../../../components/common/BaseInput";
import { addDays } from "date-fns";

export function OTPInput({ form, goBack, reset }) {
    const { user } = useSelector((state) => state.auth);
    const [otp, setOtp] = useState("");
    const { mutateAsync: getUserInformation, isLoading: gettingUserDetails } =
        useGetUserInfo();
    const { mutateAsync: verifyPin, isLoading: verifyingPin } = useVerifyPin();
    const { mutateAsync: verifyOTP, isLoading: verifyingOTP } = useVerifyOTP();
    const { mutateAsync: resendOTP, isLoading: resendingOTP } = useResendOTP();
    const [targetDate, setTargetDate] = useState(addSeconds(60));
    const { days, hours, minutes, seconds, isTimeUp } =
        useCountdown(targetDate);
    const { mutateAsync, isLoading } = useTransfer();
    const time = useMemo(
        () => ({
            days,
            hours,
            minutes,
            seconds,
        }),
        [days, hours, minutes, seconds],
    );

    // const isPin = user?.pin_enabled;
    const isPin = user?.transaction_authorization !== "OTP";

    const submit = async () => {
        try {
            const payload = {
                emailAddress: user?.emailAddress,
                partnerID: user?.partnerID,
                partnerName: user?.partnerName,
                target: form?.target,
                amount: form?.amount,
                otp: hashStuff({
                    username: user?.username,
                    password: otp,
                }).hash512,
                use_pin: user?.pin_enabled ? 1 : 0,
                accountNumber: form?.accountNumber,
                accountName: form?.accountName,
                bankCode: form?.bankCode,
                bankName: form?.bankName,
                sortCode: form?.sortCode,
                saveBeneficiary: form?.saveBeneficiary ? 1 : 0,
                transferCategory: form?.transferCategoryCode?.value,
                KYCStatus: user?.KYCStatus,
                recipient_username: form?.recipient_username,
                phoneNumber: user?.phoneNumber,
                totalAmount: form?.charge + form?.amount,
                narration: form?.narration || "",
            };
            if (isPin) {
                await verifyPin({
                    pin: payload.otp,
                });
            } else {
                await verifyOTP({
                    otp: payload.otp,
                    emailAddress: user?.emailAddress,
                });
            }
            const response = await mutateAsync(payload);
            toast.success(response?.data?.message);
            const res = await getUserInformation();
            localStorage.setItem("user", JSON.stringify(res.data));
            setTimeout(() => {
                reset();
            }, 1000);
        } catch (error) {
            console.error(error);
            toast.error(error?.response?.data?.message || "An error occured");
        }
    };

    const handleResendOTP = async () => {
        await resendOTP({
            fullName: user?.fullName,
            emailAddress: user?.emailAddress,
            phoneNumber: user?.phoneNumber,
        });
        setTargetDate(addSeconds(60));
    };

    return (
        <Box className="space-y-8">
            <p className="text-center font-bold text-xl">
                {isPin ? "PIN" : "OTP"} Confirmation
            </p>

            <p>
                Please{" "}
                {isPin
                    ? "enter your authorization PIN below"
                    : "enter OTP sent to your registered email address (ensure your mailbox is not full)."}
            </p>

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    mb: "2rem",
                    maxWidth: "100%",
                }}
            >
                <BaseInput
                    label={`${isPin ? "PIN" : "OTP"} Code`}
                    onlyNumbers={true}
                    value={otp}
                    handleChange={(e) => setOtp(e.target.value)}
                />
            </Box>

            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                {!isPin &&
                    time.days + time.hours + time.minutes + time.seconds >
                        0 && (
                        <Typography
                            variant="body1"
                            component="div"
                            sx={{ mb: "1rem" }}
                        >
                            Resend code in{" "}
                            <Typography
                                variant="body1"
                                color="secondary"
                                component="span"
                            >
                                {`(00:${
                                    time.seconds > 0
                                        ? String(time.seconds).padStart(2, "0")
                                        : "00"
                                })`}
                            </Typography>
                        </Typography>
                    )}

                {!isPin &&
                    time.days + time.hours + time.minutes + time.seconds <=
                        0 && (
                        <Button
                            variant="text"
                            color="secondary"
                            sx={{ mb: "1rem" }}
                            onClick={handleResendOTP}
                        >
                            {resendingOTP ? "please wait" : "resend otp"}
                        </Button>
                    )}

                <Box className="flex gap-4 w-full">
                    <Button
                        variant="outlined"
                        fullWidth
                        sx={{ padding: "1rem", flex: 1 }}
                        onClick={goBack}
                        // disabled={verifyLoading}
                    >
                        go Back
                    </Button>
                    <Button
                        variant="contained"
                        fullWidth
                        sx={{ padding: "1rem", flex: 1 }}
                        onClick={submit}
                        // disabled={verifyLoading}
                    >
                        {isLoading || verifyingPin || verifyingOTP ? (
                            <CircularProgress color="primary" size="1.5rem" />
                        ) : (
                            "Pay"
                        )}
                    </Button>
                </Box>
            </Box>
        </Box>
    );
}
