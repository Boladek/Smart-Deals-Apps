import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { useQuery } from "react-query";
import { useNavigate } from "react-router-dom";

import {
    Box,
    Typography,
    Button,
    Rating,
    Stack,
} from "../../components/common/muiComponents";
import Loader from "../../components/common/FullSpinLoader";
import DiscountReviewsModal from "../../components/common/DiscountReviewsModal";
import Container from "../../components/common/Container";
import { fetchPartnerDetails } from "../../api/partner";
import { fetchPartnerRating } from "../../api/common/request";

const mainContainerStyles = {
    padding: { md: "2rem", sm: "1rem", xs: 0 },
};

const flexContainer = {
    display: "flex",
    justifyContent: "center",
    pb: { md: "3rem", xs: "2rem" },
    ml: {
        xs: 0,
        lg: "-240px",
    },
};

const formContainerStyles = {
    width: "33rem",
    boxShadow: "rgba(100, 100, 111, 0.2) 0px 7px 29px 0px",
    borderRadius: "1rem",
    maxWidth: "100%",
};

const discountContainerStyle = {
    p: ".5rem",
    width: "100%",
    textAlign: "center",
    position: "relative",
};

const PartnerDetails = () => {
    const [openReviewsModal, setOpenReviewsModal] = useState(false);
    const [ratingData, setRatingData] = useState([]);

    const { user, region } = useSelector((state) => state.auth);
    const navigate = useNavigate();

    const {
        isLoading: isPartnerLoading,
        data: partner = {},
        isError: partnerError,
        error: partnerErrorMessage,
    } = useQuery(
        ["fetch-partner-details", user?.partnerID, user?.username],
        () =>
            fetchPartnerDetails({
                region: region?.region,
                partnerID: user?.partnerID,
                username: user?.username,
            }),
        {
            select: (data) => {
                return data?.data;
            },
            staleTime: Infinity,
            enabled: !!user?.partnerID && !!user?.username,
            cacheTime: 4 * 60 * 60 * 1000,
        },
    );

    useEffect(() => {
        let isMounted = true;
        if (partner?.partnerID) {
            (async () => {
                try {
                    const { data } = await fetchPartnerRating({
                        partnerID: partner?.partnerID,
                        region: region?.region,
                    });
                    if (isMounted) {
                        setRatingData(data);
                    }
                } catch (error) {
                    if (error.response) {
                        toast.error(error.response.data.message);
                    } else if (error.request) {
                        toast.error("Internal Server Error");
                    } else {
                        toast.error("Error", error.message);
                    }
                }
            })();
        }

        return () => {
            isMounted = false;
        };
    }, [partner?.partnerID, region?.region]);

    useEffect(() => {
        if (partnerError) {
            if (partnerErrorMessage.response) {
                toast.error(partnerErrorMessage.response.data?.message);
            } else if (partnerErrorMessage.request) {
                toast.error("Internal Server Error");
            } else {
                toast.error("Error", partnerErrorMessage.message);
            }
        }
    }, [partnerError, partnerErrorMessage]);

    if (isPartnerLoading) {
        return <Loader />;
    }

    return (
        <Container>
            <Box sx={mainContainerStyles}>
                <Box sx={flexContainer}>
                    <Box sx={formContainerStyles}>
                        <Box
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                marginBottom: "2rem",
                                p: "1rem",
                            }}
                        >
                            <Box
                                sx={{
                                    width: "10rem",
                                    // mb: "1rem",
                                    display: "flex",
                                    justifyContent: "center",
                                    borderRadius: "50%",
                                }}
                            >
                                <img
                                    src={partner?.partnerLogo}
                                    alt=""
                                    height="auto"
                                    width="100%"
                                    style={{
                                        objectFit: "cover",
                                        borderRadius: "50%",
                                    }}
                                />
                            </Box>

                            <Box sx={discountContainerStyle}>
                                <Box>
                                    <Box
                                        sx={{
                                            display: "flex",
                                            justifyContent: "center",
                                            alignItems: "center",
                                        }}
                                    >
                                        <Box>
                                            <Typography
                                                variant="body2"
                                                sx={{
                                                    fontWeight: 700,
                                                    textTransform: "capitalize",
                                                }}
                                            >
                                                {partner?.partnerName}
                                            </Typography>
                                            <Box
                                                sx={{
                                                    display: {
                                                        xs: "block",
                                                        md: "none",
                                                    },
                                                }}
                                            >
                                                <Typography
                                                    variant="body1"
                                                    sx={{
                                                        backgroundColor:
                                                            "secondary.main",
                                                        color: "#fff",
                                                        p: "1.1rem .7rem",
                                                        border: "2px solid #6699CC",
                                                        m: 0,
                                                        borderRadius: "9999px",
                                                        fontWeight: 700,
                                                        display: "inline-block",
                                                    }}
                                                >{`-${partner?.discount}%`}</Typography>
                                            </Box>
                                            <Typography
                                                variant="caption"
                                                sx={{
                                                    width: "75%",
                                                    display: "inline-block",
                                                }}
                                            >
                                                {partner?.description}
                                            </Typography>

                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    justifyContent: "center",
                                                    alignItems: "center",
                                                }}
                                            >
                                                <Rating
                                                    name=""
                                                    value={partner?.rating}
                                                    readOnly
                                                />

                                                <Button
                                                    variant="text"
                                                    color="secondary"
                                                    sx={{
                                                        textDecoration:
                                                            "underline",
                                                        textTransform: "none",
                                                        "&:hover": {
                                                            textDecoration:
                                                                "underline",
                                                        },
                                                    }}
                                                    onClick={() => {
                                                        if (
                                                            (partner?.review ||
                                                                0) === 0
                                                        ) {
                                                            toast.error(
                                                                "There are no reviews for this partner yet",
                                                            );
                                                            return;
                                                        }
                                                        setOpenReviewsModal(
                                                            true,
                                                        );
                                                    }}
                                                >
                                                    {`From ${
                                                        partner?.review || 0
                                                    } ${
                                                        Number(
                                                            partner?.review ||
                                                                0,
                                                        ) > 0
                                                            ? "reviews"
                                                            : "review"
                                                    }`}
                                                </Button>
                                            </Box>

                                            <Box>
                                                <Typography
                                                    variant="body2"
                                                    sx={{
                                                        fontWeight: 600,
                                                        textTransform: "none",
                                                        textAlign: "center",
                                                        mt: "1rem",
                                                    }}
                                                >
                                                    Terms and Conditions
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    sx={{
                                                        textAlign: "center",
                                                        // mb: "1rem",
                                                        lineHeight: 1,
                                                        mb: 1,
                                                        whiteSpace: "pre-line",
                                                    }}
                                                >
                                                    {partner?.terms}
                                                </Typography>
                                            </Box>
                                        </Box>
                                        <Typography
                                            variant="body1"
                                            sx={{
                                                backgroundColor:
                                                    "secondary.main",
                                                color: "#fff",
                                                p: "1.1rem .7rem",
                                                border: "2px solid #6699CC",
                                                m: 0,
                                                borderRadius: "9999px",
                                                fontWeight: 700,
                                                ml: "1rem",
                                                position: "absolute",
                                                right: 0,
                                                top: 0,
                                                display: {
                                                    xs: "none",
                                                    md: "block",
                                                },
                                            }}
                                        >{`-${partner?.discount}%`}</Typography>
                                    </Box>

                                    <Box>
                                        <Typography
                                            variant="body1"
                                            sx={{
                                                fontWeight: 600,
                                                textTransform: "none",
                                                textAlign: "center",
                                                my: "1rem",
                                            }}
                                        >
                                            {`Partner Code: ${partner?.partnerCode}`}
                                        </Typography>

                                        <Button
                                            variant="contained"
                                            sx={{ width: "100%", py: "1rem" }}
                                            onClick={() => {
                                                navigate(
                                                    "/partner-admin/discount-claim/complete-claim",
                                                );
                                            }}
                                        >
                                            proceed
                                        </Button>

                                        <Stack
                                            direction="row"
                                            justifyContent="center"
                                            alignItems="center"
                                            spacing={2}
                                        >
                                            <Button
                                                variant="text"
                                                sx={{
                                                    textTransform: "capitalize",
                                                    color: "#000",
                                                    py: "1rem",
                                                }}
                                                onClick={() => navigate(-1)}
                                            >
                                                go back
                                            </Button>
                                        </Stack>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Box>

            <DiscountReviewsModal
                open={openReviewsModal}
                handleClose={() => {
                    setOpenReviewsModal(false);
                }}
                ratingData={ratingData}
            />
        </Container>
    );
};

export default PartnerDetails;
