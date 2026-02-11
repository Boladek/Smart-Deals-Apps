import React, { useState } from "react";
import {
    Card,
    CardContent,
    Typography,
    IconButton,
    Box,
    Button,
} from "@mui/material";
import { AccountBalanceWallet, AccountBalance } from "@mui/icons-material"; // Icons for Wallet and Bank
import { grey } from "@mui/material/colors";

export function SelectTransferOption({ gotoNext, handleForm }) {
    const [selectedOption, setSelectedOption] = useState(null);

    const handleSelection = (option) => {
        setSelectedOption(option);
    };

    const handleProceed = () => {
        if (selectedOption) {
            // Logic for proceed, e.g., navigate or submit the form
            // console.log(`Proceeding with ${selectedOption}`);
            handleForm({
                target: selectedOption,
            });
            gotoNext();
        } else {
            alert("Please select a transfer option first.");
        }
    };

    return (
        <Box className="space-y-4" sx={{ maxWidth: 400, margin: "0 auto" }}>
            {/* Title */}
            <Typography
                variant="h5"
                sx={{
                    fontWeight: 600,
                    textAlign: "center",
                    color: "#111",
                    mb: 4,
                }}
            >
                Select Transfer Option
            </Typography>

            {/* Wallet Card */}
            <Card
                onClick={() => handleSelection("wallet")}
                sx={{
                    cursor: "pointer",
                    border:
                        selectedOption === "wallet"
                            ? `2px solid var(--color-primary)`
                            : "1px solid #e0e0e0",
                    boxShadow: selectedOption === "wallet" ? 3 : 1,
                    "&:hover": { boxShadow: 3 },
                    transition: "box-shadow 0.2s ease",
                    backgroundColor:
                        selectedOption === "wallet"
                            ? "var(--color-secondary)"
                            : "white",
                }}
            >
                <CardContent sx={{ textAlign: "center", paddingBottom: 2 }}>
                    <IconButton
                        sx={{
                            fontSize: 40,
                            color:
                                selectedOption === "wallet"
                                    ? "var(--color-primary)"
                                    : "#888",
                        }}
                    >
                        <AccountBalanceWallet />
                    </IconButton>
                    <Typography variant="body1" sx={{ fontWeight: 700, mt: 1 }}>
                        Wallet
                    </Typography>
                </CardContent>
            </Card>

            {/* Bank Card */}
            <Card
                onClick={() => handleSelection("bank")}
                sx={{
                    cursor: "pointer",
                    border:
                        selectedOption === "bank"
                            ? `2px solid var(--color-primary)`
                            : "1px solid #e0e0e0",
                    boxShadow: selectedOption === "bank" ? 3 : 1,
                    "&:hover": { boxShadow: 3 },
                    transition: "box-shadow 0.2s ease",
                    backgroundColor:
                        selectedOption === "bank"
                            ? "var(--color-secondary)"
                            : "white",
                }}
            >
                <CardContent sx={{ textAlign: "center", paddingBottom: 2 }}>
                    <IconButton
                        sx={{
                            fontSize: 40,
                            color:
                                selectedOption === "bank"
                                    ? "var(--color-primary)"
                                    : "#888",
                        }}
                    >
                        <AccountBalance />
                    </IconButton>
                    <Typography variant="body1" sx={{ fontWeight: 700, mt: 1 }}>
                        Bank
                    </Typography>
                </CardContent>
            </Card>

            {/* Proceed Button */}
            <Box sx={{ textAlign: "center", mt: 4 }}>
                <Button
                    variant="contained"
                    color="primary"
                    onClick={handleProceed}
                    sx={{
                        width: "100%",
                        py: 1.5,
                        borderRadius: "8px",
                        fontWeight: 700,
                    }}
                    disabled={!selectedOption}
                >
                    Proceed
                </Button>
            </Box>
        </Box>
    );
}
