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
// import TransactionCard from "./TransactionCard";
import { formatNumber } from "../../../../utils/helpers/functions";

const today = new Date();
const twoWeeksAgo = new Date(today);
twoWeeksAgo.setDate(today.getDate() - 14);

export default function AccountStatement() {
    const [startDate, setStartDate] = useState(
        twoWeeksAgo.toISOString().split("T")[0],
    );
    const [endDate, setEndDate] = useState(today.toISOString().split("T")[0]);
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState(null);

    const handleApplyFilter = async () => {
        setLoading(true);
        // simulate API delay
        setTimeout(() => setLoading(false), 600);
    };

    const handleReset = () => {
        setStartDate("");
        setEndDate("");
    };

    const { data = [], isLoading } = useGetTransactionStatement({
        sdate: startDate,
        edate: endDate,
    });

    return (
        <Box className="p-8 space-y-4">
            <Paper className="p-4 rounded-xl shadow-sm">
                <Box className="flex justify-between">
                    <h3 className="text-2xl">Account Statement</h3>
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

                        {/* <div className="flex gap-2">
                        <Button
                            variant="contained"
                            onClick={handleApplyFilter}
                            disabled={loading}
                            sx={{ textTransform: "none", fontWeight: 600 }}
                        >
                            {loading ? <CircularProgress size={18} /> : "Apply"}
                        </Button>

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
                            <TableCell>Transaction Ref</TableCell>
                            <TableCell>Full Name</TableCell>
                            <TableCell>Amount</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Created Date</TableCell>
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
                                    <TableCell>{row.transactionRef}</TableCell>
                                    <TableCell>{row.fullName}</TableCell>
                                    <TableCell>
                                        ₦{formatNumber(row.transactionAmount)}
                                    </TableCell>
                                    <TableCell>{row.status}</TableCell>
                                    <TableCell>{row.createdDate}</TableCell>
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

            {/* {open && selected && (
                <TransactionCard
                    transaction={selected}
                    handleClose={() => {
                        setOpen(false);
                        setSelected(null);
                    }}
                />
            )} */}
        </Box>
    );
}
