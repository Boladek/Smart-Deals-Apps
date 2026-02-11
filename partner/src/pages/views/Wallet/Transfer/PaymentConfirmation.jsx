import {
    Box,
    Typography,
    Button,
    CircularProgress,
} from "../../../../components/common/muiComponents";
import {
    IoArrowBackCircleOutline,
    IoCheckmarkCircleOutline,
    IoCardOutline,
    IoPersonCircleOutline,
    IoListCircleOutline,
    IoWalletOutline,
} from "react-icons/io5"; // Added icons for each row
import { useSendOTP } from "../../../../hooks/useTransferHooks";
import { useSelector } from "react-redux";
import { formatNumber } from "../../../../utils/helpers/functions";

export function PaymentConfirmation({ goBack, form, gotoNext, handleForm }) {
    const { user } = useSelector((state) => state.auth);
    const isBank = form.target === "bank";
    const isWallet = form.target === "wallet";
    const { mutateAsync, isLoading } = useSendOTP();

    const handleNext = async () => {
        if (user?.transaction_authorization === "OTP") {
            await mutateAsync({
                fullName: user?.fullName,
                emailAddress: user?.emailAddress,
                phoneNumber: user?.phoneNumber,
            });
        }
        gotoNext();
    };

    return (
        <Box>
            <p className="text-center font-bold text-xl">
                {/* {isBank ? "Bank Details" : "Wallet Details"} */}
                Transaction Details
            </p>

            <Box sx={{ mt: "1.5rem" }}>
                {/* Bank Details */}
                {isBank && (
                    <Box sx={{ display: "grid", gap: "1rem", mt: "1rem" }}>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center border-b pb-2">
                                <IoCardOutline className="text-xl text-gray-700" />
                                <div className="flex-1 ml-2 flex justify-between items-center">
                                    <Typography
                                        variant="body2"
                                        className="font-bold"
                                    >
                                        Bank Name
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        className="text-gray-700"
                                    >
                                        {form.bankName}
                                    </Typography>
                                </div>
                            </div>

                            <div className="flex justify-between items-center border-b pb-2">
                                <IoPersonCircleOutline className="text-xl text-gray-700" />
                                <div className="flex-1 ml-2 flex justify-between items-center">
                                    <Typography
                                        variant="body2"
                                        className="font-bold"
                                    >
                                        Account Name
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        className="text-gray-700"
                                    >
                                        {form.accountName}
                                    </Typography>
                                </div>
                            </div>

                            <div className="flex justify-between items-center border-b pb-2">
                                <IoListCircleOutline className="text-xl text-gray-700" />
                                <div className="flex-1 ml-2 flex justify-between items-center">
                                    <Typography
                                        variant="body2"
                                        className="font-bold"
                                    >
                                        Account Number
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        className="text-gray-700"
                                    >
                                        {form.accountNumber}
                                    </Typography>
                                </div>
                            </div>

                            <div className="flex justify-between items-center border-b pb-2">
                                <IoWalletOutline className="text-xl text-gray-700" />
                                <div className="flex-1 ml-2 flex justify-between items-center">
                                    <Typography
                                        variant="body2"
                                        className="font-bold"
                                    >
                                        Amount
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        className="text-gray-700"
                                    >
                                        ₦ {formatNumber(form.amount)}
                                    </Typography>
                                </div>
                            </div>

                            <div className="flex justify-between items-center border-b pb-2">
                                <IoCardOutline className="text-xl text-gray-700" />
                                <div className="flex-1 ml-2 flex justify-between items-center">
                                    <Typography
                                        variant="body2"
                                        className="font-bold"
                                    >
                                        Charge
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        className="text-gray-700"
                                    >
                                        ₦{" "}
                                        {formatNumber(
                                            form?.totalAmount - form?.amount,
                                        )}
                                    </Typography>
                                </div>
                            </div>
                            <div className="flex justify-between items-center border-b pb-2">
                                <IoWalletOutline className="text-xl text-gray-700" />
                                <div className="flex-1 ml-2 flex justify-between items-center">
                                    <Typography
                                        variant="body2"
                                        className="font-bold"
                                    >
                                        Total Amount
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        className="text-gray-700"
                                    >
                                        ₦ {formatNumber(form?.totalAmount)}
                                    </Typography>
                                </div>
                            </div>
                        </div>
                    </Box>
                )}

                {/* Wallet Details */}
                {isWallet && (
                    <Box sx={{ display: "grid", gap: "1rem", mt: "1rem" }}>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center border-b pb-2">
                                <IoPersonCircleOutline className="text-xl text-gray-700" />
                                <div className="flex-1 ml-2 flex justify-between items-center">
                                    <Typography
                                        variant="body2"
                                        className="font-bold"
                                    >
                                        Recipient Username
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        className="text-gray-700"
                                    >
                                        {form.recipient_username}
                                    </Typography>
                                </div>
                            </div>

                            <div className="flex justify-between items-center border-b pb-2">
                                <IoPersonCircleOutline className="text-xl text-gray-700" />
                                <div className="flex-1 ml-2 flex justify-between items-center">
                                    <Typography
                                        variant="body2"
                                        className="font-bold"
                                    >
                                        Recipient
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        className="text-gray-700"
                                    >
                                        {form?.recipientFullName}
                                    </Typography>
                                </div>
                            </div>

                            <div className="flex justify-between items-center border-b pb-2">
                                <IoWalletOutline className="text-xl text-gray-700" />
                                <div className="flex-1 ml-2 flex justify-between items-center">
                                    <Typography
                                        variant="body2"
                                        className="font-bold"
                                    >
                                        Amount
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        className="text-gray-700"
                                    >
                                        ₦ {formatNumber(form.amount)}
                                    </Typography>
                                </div>
                            </div>
                        </div>
                    </Box>
                )}
            </Box>

            {/* Action Buttons */}
            <Box className="mt-4 gap-4 flex justify-between">
                <Button
                    variant="outlined"
                    color="primary"
                    onClick={goBack}
                    className="flex items-center gap-2 flex-1"
                    sx={{ padding: "1rem", mt: "1.5rem" }}
                >
                    <IoArrowBackCircleOutline className="text-lg" />
                    Go Back
                </Button>
                <Button
                    variant="contained"
                    color="primary"
                    className="flex items-center gap-2 flex-1"
                    onClick={handleNext}
                    disabled={isLoading}
                    sx={{ padding: "1rem", mt: "1.5rem" }}
                    // Implement your confirm functionality here
                >
                    {isLoading ? (
                        <CircularProgress />
                    ) : (
                        <>
                            <IoCheckmarkCircleOutline className="text-lg" />
                            Confirm
                        </>
                    )}
                </Button>
            </Box>
        </Box>
    );
}
