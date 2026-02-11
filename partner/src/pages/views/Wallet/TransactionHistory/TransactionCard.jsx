import {
    Card,
    CardContent,
    Typography,
    Button,
    Box,
    Dialog,
} from "@mui/material";
import {
    // formatDate,
    formatNumber,
    handleStatusColor,
} from "../../../../utils/helpers/functions";

export default function TransactionCard({ transaction, handleClose }) {
    const {
        absoluteAmount,
        currentBalance,
        status,
        transactionRef,
        narration,
        period,
        transactionType,
        recipientName,
        recipientUsername,
        recipientAccount,
        recipientBank,
        valueDate,
    } = transaction;

    // Function to display `-` when the value is null or empty
    const displayValue = (value) => (value ? value : "-");

    return (
        <Dialog open={true} onClose={handleClose}>
            <Card className="bg-white shadow-lg rounded-xl p-6 max-w-lg mx-auto">
                <Typography
                    variant="h6"
                    component="h2"
                    className="text-xl font-semibold mb-4 text-center"
                >
                    Transaction Details
                </Typography>
                <CardContent className="space-y-2">
                    <Box className="flex justify-between">
                        <Box className="flex-1">
                            <strong>Recipient Name:</strong>
                        </Box>
                        <Box className="flex-1 truncate text-right">
                            {displayValue(recipientName)}
                        </Box>
                    </Box>
                    <Box className="flex justify-between">
                        <Box className="flex-1">
                            <strong>Recipient Username:</strong>
                        </Box>
                        <Box className="flex-1 truncate text-right">
                            {displayValue(recipientUsername)}
                        </Box>
                    </Box>
                    <Box className="flex justify-between">
                        <Box className="flex-1">
                            <strong>Recipient Account:</strong>
                        </Box>
                        <Box className="flex-1 truncate text-right">
                            {displayValue(recipientAccount)}
                        </Box>
                    </Box>
                    <Box className="flex justify-between">
                        <Box className="flex-1">
                            <strong>Recipient Bank:</strong>
                        </Box>
                        <Box className="flex-1 truncate text-right">
                            {displayValue(recipientBank)}
                        </Box>
                    </Box>
                    <Box className="flex justify-between">
                        <Box className="flex-1">
                            <strong>Transaction Amount:</strong>
                        </Box>
                        <Box className="flex-1 truncate text-right">
                            ₦ {formatNumber(absoluteAmount)}
                        </Box>
                    </Box>
                    <Box className="flex justify-between">
                        <Box className="flex-1">
                            <strong>Current Balance:</strong>
                        </Box>
                        <Box className="flex-1 truncate text-right">
                            ₦ {formatNumber(currentBalance)}
                        </Box>
                    </Box>
                    <Box className="flex justify-between">
                        <Box className="flex-1">
                            <strong>Status:</strong>
                        </Box>
                        <Box
                            className="flex-1 truncate text-right"
                            style={{
                                color: handleStatusColor(status),
                                fontSize: 18,
                            }}
                        >
                            {status}
                        </Box>
                    </Box>

                    <Box className="flex justify-between">
                        <Box className="flex-1">
                            <strong>Transaction Reference:</strong>
                        </Box>
                        <Box className="flex-1 truncate text-right">
                            {transactionRef}
                        </Box>
                    </Box>

                    <Box className="flex justify-between">
                        <Box className="flex-1">
                            <strong>Transaction Type:</strong>
                        </Box>
                        <Box
                            className="flex-1 truncate text-right"
                            style={{
                                color:
                                    transactionType === "DEPOSIT"
                                        ? "green"
                                        : "red",
                            }}
                        >
                            {transactionType}
                        </Box>
                    </Box>

                    <Box className="flex justify-between">
                        <Box className="flex-1">
                            <strong>Transaction Date:</strong>
                        </Box>
                        <Box className="flex-1 truncate text-right">
                            {new Date(valueDate).toLocaleString()}
                        </Box>
                    </Box>

                    <Box className="border border-gray-400 rounded-md p-2 space-y-1">
                        <Box className="flex-1">
                            <strong>Narration:</strong>
                        </Box>
                        <Box className="">{narration}</Box>
                    </Box>

                    <Box className="flex justify-between pt-4">
                        <Button
                            variant="contained"
                            color="error"
                            onClick={handleClose}
                            className="w-full"
                        >
                            Close
                        </Button>
                    </Box>
                </CardContent>
            </Card>
        </Dialog>
    );
}
