import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useFormik } from "formik";
import * as yup from "yup";
import { toast } from "react-toastify";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

import {
	Box,
	Button,
	Typography,
	CircularProgress,
} from "../../components/common/muiComponents";
import TextFieldComponent from "../../components/common/TextFieldComponent";
import Container from "../../components/common/Container";
import { VERIFIED_USER_DETAILS } from "../../utils/constants";
import { getUserDetails } from "../../api/partner";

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

const profileCardStyles = {
	display: "flex",
	alignItems: "center",
	mb: "1rem",
	p: "1rem",
	backgroundSize: "cover",
	backgroundRepeat: "no-repeat",
	backgroundPosition: "center",
	borderRadius: "1rem",
};

const profileAvatarContainerStyles = {
	width: "10rem",
	height: "10rem",
	mr: "1rem",
	display: "flex",
	alignItems: "center",
};

const profileImageStyles = { objectFit: "cover", borderRadius: "50%" };

const profileIconStyles = {
	fontSize: "10rem",
};

const userDataContainerStyles = {
	display: "flex",
	flexDirection: "column",
	justifyContent: "center",
};

const textStyles = {
	color: "#fff",
	mb: "1.5rem",
	// "&:last-child": {
	// 	mb: "1rem",
	// },
};

const userProfileDetailsContainerStyle = {
	// p: "1rem",
	// backgroundSize: "cover",
	// backgroundRepeat: "no-repeat",
	// backgroundPosition: "center",
	// borderRadius: "1rem",
};

const statusTextStyles = {
	color: "#fff",
	p: "0.5rem",
	display: "inline-block",
	textTransform: "capitalize",
	borderRadius: ".5rem",
};

const buttonStyles = {
	padding: "1rem",
	mt: "1rem",
	textTransform: "capitalize",
};

const validationSchema = yup.object({
	username: yup
		.string("Please enter your username")
		.min(3, "Username should be of minimum 3 characters length")
		.required("Username is required"),
});

const verifyUserFields = {
	username: "",
};

const ClaimDiscount = () => {
	const [verifiedUserDetails, setVerifiedUserDetails] = useState(null);

	const navigate = useNavigate();
	const { user, region } = useSelector((state) => state.auth);

	const formik = useFormik({
		initialValues: verifyUserFields,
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
				recipient_username: values.username,
				region: region.region,
			};
			const response = await getUserDetails(payload);
			setVerifiedUserDetails(response);
			localStorage.setItem(VERIFIED_USER_DETAILS, JSON.stringify(response));
			stopSubmitLoading();
			resetForm();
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

	return (
		<Container>
			<Box sx={mainContainerStyles}>
				<Box sx={flexContainer}>
					<Box
						sx={{
							...formContainerStyles,
							...(verifiedUserDetails && { boxShadow: "none" }),
						}}
					>
						{!verifiedUserDetails ? (
							<Box sx={{ p: "1rem" }}>
								<Typography
									variant="h6"
									sx={{ textAlign: "center", fontWeight: 700 }}
								>
									Verify User Details
								</Typography>

								<Box
									component="form"
									sx={{
										p: { md: "3rem", xs: "1rem" },
									}}
									noValidate
									autoComplete="off"
									onSubmit={formik.handleSubmit}
								>
									<Box>
										<Box sx={{ mb: "1rem" }}>
											<TextFieldComponent
												value={formik.values.username}
												onChange={formik.handleChange}
												label="Username"
												id="username"
												name="username"
												required
												error={
													formik.touched.username &&
													Boolean(formik.errors.username)
												}
												helperText={
													formik.touched.username && formik.errors.username
												}
											/>
										</Box>
									</Box>

									<Button
										type="submit"
										variant="contained"
										color="primary"
										fullWidth
										sx={buttonStyles}
										disabled={formik.isSubmitting}
									>
										{formik.isSubmitting ? (
											<CircularProgress size="1.5rem" />
										) : (
											"verify user"
										)}
									</Button>
								</Box>
							</Box>
						) : (
							<Box sx={userProfileDetailsContainerStyle}>
								<Box
									sx={{
										...profileCardStyles,
										backgroundImage: `url(${verifiedUserDetails?.skin})`,
									}}
								>
									<Box sx={profileAvatarContainerStyles}>
										{verifiedUserDetails?.logo ? (
											<img
												src={verifiedUserDetails?.logo}
												alt="avatar"
												width="100%"
												height="100%"
												style={profileImageStyles}
											/>
										) : (
											<AccountCircleIcon
												color="primary"
												sx={profileIconStyles}
											/>
										)}
									</Box>
									<Box sx={userDataContainerStyles}>
										<Typography
											variant="body1"
											sx={{ ...textStyles, fontWeight: "bold" }}
										>
											{verifiedUserDetails?.fullName}
										</Typography>
										<Typography variant="body1" sx={textStyles}>
											{verifiedUserDetails?.recipient_username}
										</Typography>
										<Typography variant="body1" sx={textStyles}>
											{verifiedUserDetails?.emailAddress}
										</Typography>
										<Typography variant="body1" sx={textStyles}>
											{verifiedUserDetails?.phoneNumber}
										</Typography>

										<Box>
											<Typography
												variant="body1"
												sx={{
													...statusTextStyles,
													backgroundColor:
														verifiedUserDetails?.status === 1 ? "green" : "red",
												}}
											>
												{verifiedUserDetails?.status === 1
													? "active"
													: "inactive"}
											</Typography>
										</Box>
									</Box>
								</Box>

								<Button
									type="submit"
									variant="contained"
									color="primary"
									fullWidth
									sx={{ ...buttonStyles, mb: "1rem" }}
									onClick={() => {
										navigate("/partner-admin/discount-claim/partner-details");
									}}
									disabled={verifiedUserDetails?.status === 0}
								>
									{formik.isSubmitting ? (
										<CircularProgress size="1.5rem" />
									) : (
										"process discount"
									)}
								</Button>

								<Box
									sx={{
										display: "flex",
										justifyContent: "center",
										gap: "1rem",
									}}
								>
									<Button
										variant="text"
										sx={{ textTransform: "capitalize", color: "#000" }}
										onClick={() => setVerifiedUserDetails(null)}
									>
										go back
									</Button>
								</Box>
							</Box>
						)}
					</Box>
				</Box>
			</Box>
		</Container>
	);
};

export default ClaimDiscount;
