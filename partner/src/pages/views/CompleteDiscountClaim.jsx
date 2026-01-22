import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { useQuery } from "react-query";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { useFormik } from "formik";
import * as yup from "yup";

import {
	Box,
	Typography,
	Button,
	Rating,
	Stack,
	TextField,
	InputAdornment,
} from "../../components/common/muiComponents";
import Loader from "../../components/common/FullSpinLoader";
import DiscountReviewsModal from "../../components/common/DiscountReviewsModal";
import {
	fetchPartnerDetails,
	claimDiscount,
	getPaymentMethod,
} from "../../api/partner";
import { fetchPartnerRating } from "../../api/common/request";
import {
	DEVICETYPE,
	currencySymbolMap,
	VERIFIED_USER_DETAILS,
} from "../../utils/constants";
import SelectFieldComponent from "../../components/common/SelectFieldComponent";
import Container from "../../components/common/Container";
import { parseJSONObjectFromLocalStorage } from "../../utils/helpers/functions";
import DiscountSuccessModal from "../../components/common/DiscountSuccessModal";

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

const initialValues = {
	amount: "",
	paymentMethod: "",
};

const validationSchema = yup.object({
	amount: yup
		.number("Please the order amount")
		.required("Order amount is required")
		.test("nonZero", "Amount must be greater than 0", (value) => value > 0),
	paymentMethod: yup
		.string("Select payment method")
		.required("Payment method is required"),
});

const customer = parseJSONObjectFromLocalStorage(VERIFIED_USER_DETAILS);

const CompleteDiscountClaim = () => {
	const [openReviewsModal, setOpenReviewsModal] = useState(false);
	const [ratingData, setRatingData] = useState([]);
	const [openSuccessModal, setOpenSuccessModal] = useState(false);
	const [discountDetails, setDiscountDetails] = useState({});

	const { user, region } = useSelector((state) => state.auth);
	const navigate = useNavigate();

	const formik = useFormik({
		initialValues,
		validationSchema,
		onSubmit: (values) => {
			handleSubmit(
				values,
				() => formik.setSubmitting(false),
				() => formik.resetForm()
			);
		},
	});

	const handleSubmit = async (values, stopSubmitLoading, resetForm) => {
		try {
			const payload = {
				username: user?.username,
				recipient_username: customer?.recipient_username,
				phoneNumber: customer?.phoneNumber,
				emailAddress: customer?.emailAddress,
				bill: Number(values?.amount),
				discount: partner?.discount,
				partnerID: partner?.partnerID,
				partnerName: partner?.partnerName,
				url: partner?.partnerLogo,
				region: region?.region,
				deviceType: DEVICETYPE,
				accountType: partner?.accountType,
				discountType: partner?.discountType,
				paymentMethod: values?.paymentMethod,
				agent: user?.agent,
			};

			if (user?.agent === 1) {
				payload.attendant = user?.agent_code;
				payload.attendant_name = user?.fullName;
			}
			const response = await claimDiscount(payload);

			stopSubmitLoading();
			resetForm();

			setDiscountDetails(response?.data);
			setOpenSuccessModal(true);
		} catch (error) {
			stopSubmitLoading();
			if (error) {
				if (error.response) {
					toast.error(error.response.data?.message);
				} else if (error.request) {
					toast.error("Internal Server Error");
				} else {
					toast.error("Error", error.message);
				}
			}
		}
	};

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
		}
	);

	const {
		// isLoading: paymentMethodsLoading,
		data: paymentMethods = [],
		isError: paymentMethodsError,
		error: paymentMethodsErrorMessage,
	} = useQuery(
		["fetch-payment-methods", user?.partnerID, user?.username],
		() =>
			getPaymentMethod({
				region: region?.region,
				// partnerID: user?.partnerID,
				// username: user?.username,
			}),
		{
			select: (data) => {
				return data?.data;
			},
			staleTime: Infinity,
			// enabled: !!user?.partnerID && !!user?.username,
		}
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
		if (paymentMethodsError) {
			if (paymentMethodsErrorMessage.response) {
				toast.error(paymentMethodsErrorMessage.response.data?.message);
			} else if (paymentMethodsErrorMessage.request) {
				toast.error("Internal Server Error");
			} else {
				toast.error("Error", paymentMethodsErrorMessage.message);
			}
		}
	}, [
		partnerError,
		partnerErrorMessage,
		paymentMethodsError,
		paymentMethodsErrorMessage,
	]);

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
									style={{ objectFit: "cover", borderRadius: "50%" }}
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
														backgroundColor: "secondary.main",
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
												sx={{ width: "75%", display: "inline-block" }}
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
												<Rating name="" value={partner?.rating} readOnly />

												<Button
													variant="text"
													color="secondary"
													sx={{
														textDecoration: "underline",
														textTransform: "none",
														"&:hover": {
															textDecoration: "underline",
														},
													}}
													onClick={() => {
														if ((partner?.review || 0) === 0) {
															toast.error(
																"There are no reviews for this partner yet"
															);
															return;
														}
														setOpenReviewsModal(true);
													}}
												>
													{`From ${partner?.review || 0} ${
														Number(partner?.review || 0) > 0
															? "reviews"
															: "review"
													}`}
												</Button>
											</Box>
										</Box>
										<Typography
											variant="body1"
											sx={{
												backgroundColor: "secondary.main",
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

									<Box
										component="form"
										sx={{
											width: "100%",
											mt: "1rem",
										}}
										noValidate
										autoComplete="off"
										onSubmit={formik.handleSubmit}
									>
										<TextFieldContainer>
											<TextField
												label="Attendant's Name"
												defaultValue={
													user?.agent === 1 ? user?.fullName : user?.username
												}
												id="attendantName"
												name="attendantName"
												fullWidth
												readOnly
											/>
										</TextFieldContainer>

										<TextFieldContainer>
											<TextField
												label="Total Order Amount"
												id="amount"
												name="amount"
												type="number"
												value={formik.values.amount}
												onChange={formik.handleChange}
												inputProps={{ inputMode: "numeric", pattern: "[0-9]*" }}
												sx={{
													"input::-webkit-outer-spin-button, input::-webkit-inner-spin-button":
														{
															WebkitAppearance: "none",
															margin: 0,
														},
													"input[type=number]": {
														MozAppearance: "textfield",
													},
												}}
												// eslint-disable-next-line react/jsx-no-duplicate-props
												InputProps={{
													startAdornment: (
														<InputAdornment position="start">
															{currencySymbolMap?.[region?.region]}
														</InputAdornment>
													),
												}}
												variant="outlined"
												fullWidth
												error={
													formik.touched.amount && Boolean(formik.errors.amount)
												}
												helperText={
													formik.touched.amount && formik.errors.amount
												}
											/>
										</TextFieldContainer>

										<TextFieldContainer>
											<SelectFieldComponent
												value={formik.values.paymentMethod}
												values={paymentMethods}
												onChange={formik.handleChange}
												label="Select payment method"
												id="paymentMethod"
												name="paymentMethod"
												displayValue="type"
												menuValue="code"
												error={
													formik.touched.paymentMethod &&
													Boolean(formik.errors.paymentMethod)
												}
												helperText={
													formik.touched.paymentMethod &&
													formik.errors.paymentMethod
												}
											/>
										</TextFieldContainer>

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

											<Button
												variant="contained"
												type="submit"
												sx={{ py: "1rem" }}
											>
												claim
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

			<DiscountSuccessModal
				open={openSuccessModal}
				handleClose={() => {
					setOpenSuccessModal(false);
				}}
				discountDetails={{
					...discountDetails,
					recipient_username: customer?.recipient_username,
					discount: partner?.discount,
				}}
			/>
		</Container>
	);
};

export default CompleteDiscountClaim;

const TextFieldContainer = styled.div`
	margin-bottom: 1rem;
`;
