import React, { useMemo, useState, useEffect } from "react";
import {
    Box,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    TextField,
    Button,
    CircularProgress,
    Paper,
} from "@mui/material";
import {
    useGetTransactionHistory,
    useGetTransactionStatement,
} from "../../../../hooks/useTransferHooks";
import TransactionCard from "./TransactionCard";
import {
    formatNumber,
    handleStatusColor,
} from "../../../../utils/helpers/functions";
import { toast } from "react-toastify";

const today = new Date();
const twoWeeksAgo = new Date(today);
twoWeeksAgo.setDate(today.getDate() - 14);

export default function TransactionHistory() {
    const [startDate, setStartDate] = useState(
        twoWeeksAgo.toISOString().split("T")[0],
    );
    const [endDate, setEndDate] = useState(today.toISOString().split("T")[0]);
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState(null);

    const { data = [], isLoading } = useGetTransactionHistory({
        sdate: startDate,
        edate: endDate,
    });

    const { mutateAsync, isLoading: generatingStatement } =
        useGetTransactionStatement();

    const handleGenerate = async () => {
        try {
            // Call to generate the statement
            const res = await mutateAsync({
                edate: endDate,
                sdate: startDate,
            });
            toast.success(res.message);

            // Open the new window with the generated URL in the same action
            const newWindow = window.open(res.data, "_blank");

            // Check if the window was successfully opened
            if (!newWindow) {
                toast.error("Pop-up blocker detected! Please allow pop-ups.");
            }
        } catch (err) {
            toast.error(err?.response?.data?.message || "An error occurred");
        }
    };

    return (
        <Box className="p-8 space-y-4">
            <Paper className="p-4 rounded-xl shadow-sm">
                <Box className="flex justify-between">
                    <h3 className="text-2xl">Transaction History</h3>
                    {/* Filters */}
                    <Box className="flex justify-end gap-4 items-end mb-4">
                        <TextField
                            label="Start Date"
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            InputLabelProps={{ shrink: true }}
                            size="small"
                        />

                        <TextField
                            label="End Date"
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            InputLabelProps={{ shrink: true }}
                            size="small"
                        />

                        <Button
                            variant="contained"
                            onClick={handleGenerate}
                            disabled={
                                generatingStatement ||
                                isLoading ||
                                data.length === 0
                            }
                            sx={{ textTransform: "none", fontWeight: 600 }}
                        >
                            {generatingStatement ? (
                                <CircularProgress
                                    size={18}
                                    sx={{ color: "#fff" }}
                                />
                            ) : (
                                "Generate Statement"
                            )}
                        </Button>
                        {/* <div className="flex gap-2">

                        <Button
                            variant="outlined"
                            onClick={handleReset}
                            sx={{ textTransform: "none", fontWeight: 600 }}
                        >
                            Reset
                        </Button>
                    </div> */}
                    </Box>
                </Box>

                {/* Table */}
                <Table
                    sx={{
                        "& .MuiTableCell-root": {
                            fontSize: "13px",
                        },
                        "& .MuiTableHead-root .MuiTableCell-root": {
                            fontWeight: 700,
                            backgroundColor: "#f9fafb",
                        },
                        "& .MuiTableBody-root .MuiTableCell-root": {
                            padding: "12px",
                        },
                        "& .MuiTableRow-root:hover": {
                            backgroundColor: "#f7f9fc",
                        },
                    }}
                >
                    <TableHead>
                        <TableRow>
                            <TableCell>Recipient</TableCell>
                            <TableCell>Amount</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Narration</TableCell>
                            <TableCell>Date</TableCell>
                            <TableCell>Action</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {isLoading ? (
                            <TableRow>
                                <TableCell colSpan={6} align="center">
                                    <div className="py-6">
                                        <CircularProgress size={24} />
                                    </div>
                                </TableCell>
                            </TableRow>
                        ) : data.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} align="center">
                                    <div className="py-6 text-sm text-gray-500">
                                        No records found for selected date range
                                    </div>
                                </TableCell>
                            </TableRow>
                        ) : (
                            data.map((row) => (
                                <TableRow key={row.id} hover>
                                    <TableCell>
                                        {row.recipientUsername ||
                                            row.recipientName}
                                    </TableCell>
                                    <TableCell>
                                        ₦{formatNumber(row.absoluteAmount)}
                                    </TableCell>
                                    <TableCell
                                        style={{
                                            color: handleStatusColor(
                                                row.status,
                                            ),
                                        }}
                                    >
                                        {row.status}
                                    </TableCell>
                                    <TableCell>{row.narration}</TableCell>
                                    <TableCell>{row.valueDate}</TableCell>
                                    <TableCell>
                                        <Button
                                            variant="contained"
                                            color="primary"
                                            size="small"
                                            onClick={() => {
                                                setOpen(true);
                                                setSelected(row);
                                            }}
                                        >
                                            View
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </Paper>

            {open && selected && (
                <TransactionCard
                    transaction={selected}
                    handleClose={() => {
                        setOpen(false);
                        setSelected(null);
                    }}
                />
            )}
        </Box>
    );
}
