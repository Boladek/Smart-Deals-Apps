import React, { useState } from "react";
import { Box, Typography, IconButton } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import Container from "../../components/common/Container";
import bg from "../../assets/wallet-bg.png";
import logo from "../../assets/logos/sd-logo.svg";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { formatNumber, numberFormatter } from "../../utils/helpers/functions";

function LandingPage() {
    const { user } = useSelector((state) => state.auth);
    const navigate = useNavigate();
    const [isBalanceVisible, setBalanceVisible] = useState(false);

    const toggleBalanceVisibility = () => {
        setBalanceVisible((prevState) => !prevState);
    };

    return (
        <Container>
            <div
                className="border p-4 md:p-8 rounded-lg space-y-6 text-white max-w-lg mx-auto"
                style={{
                    backgroundImage: `url(${bg})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <div className="flex justify-between">
                    <div>
                        <img src={logo} className="h-16 w-auto" />
                    </div>
                    <div className="">
                        {/* Wallet Balance and Eye Icon */}
                        <div>
                            <div className="flex items-center">
                                <Typography variant="h6">
                                    Wallet Balance
                                </Typography>
                                <IconButton
                                    onClick={toggleBalanceVisibility}
                                    color="inherit"
                                    sx={{ marginLeft: 1 }}
                                >
                                    {isBalanceVisible ? (
                                        <VisibilityOffIcon />
                                    ) : (
                                        <VisibilityIcon />
                                    )}
                                </IconButton>
                            </div>
                            <div className="text-right">
                                <Typography variant="h5">
                                    {isBalanceVisible
                                        ? `₦ ${formatNumber(
                                              user?.walletBalance,
                                          )}`
                                        : "*****"}
                                </Typography>
                            </div>
                        </div>

                        {/* Transaction History with Arrow Icon */}
                        <div
                            className="flex items-center hover:text-gray-400 cursor-pointer mt-8"
                            onClick={() =>
                                navigate(
                                    "/partner-admin/wallet/transaction-history",
                                )
                            }
                        >
                            <span style={{ marginRight: 5 }}>
                                Transaction History
                            </span>
                            <ArrowForwardIosIcon fontSize="small" />
                        </div>
                    </div>
                </div>

                {/* Member ID */}
                <div>
                    <Typography variant="body2">Member ID</Typography>
                    <Typography variant="body1">{user?.memberId}</Typography>
                </div>

                {/* Total Discount Claimed */}
                <div>
                    <Typography variant="body2">
                        Total Discount Claimed
                    </Typography>
                    <Typography variant="body1">
                        {numberFormatter(user?.total_discounts_claimed, 0)}
                    </Typography>
                </div>
            </div>
        </Container>
    );
}

export default LandingPage;
