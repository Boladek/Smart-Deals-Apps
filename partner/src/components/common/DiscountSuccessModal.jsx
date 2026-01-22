import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
	Button,
	Dialog,
	DialogContent,
	DialogTitle,
	Box,
	Typography,
} from "./muiComponents";
import closeIcon from "../../assets/icons/close-icon.svg";
import successIcon from "../../assets/icons/deal-success-icon.svg";
import {
	currencySymbolMap,
	VERIFIED_USER_DETAILS,
} from "../../utils/constants";
import { numberFormatter } from "../../utils/helpers/functions";

const successIconContainerStyle = {
	width: "6.875rem",
	mb: "1rem",
};

const textStyle = {
	mb: "1rem",
};

export default function ResponsiveDialog({
	open,
	handleClose,
	discountDetails,
}) {
	const navigate = useNavigate();
	const { region } = useSelector((state) => state.auth);

	return (
		<div>
			<Dialog
				open={open}
				onClose={() => {
					handleClose();
				}}
				aria-labelledby="responsive-dialog-title"
				sx={{
					borderRadius: "50px",
					"& .MuiDialog-paper": {
						borderRadius: "50px",
					},
				}}
			>
				<DialogTitle id="responsive-dialog-title">
					<Box
						sx={{
							display: "flex",
							justifyContent: "flex-end",
						}}
					>
						<Button
							variant="text"
							sx={{ height: "3rem", width: "3rem" }}
							onClick={() => {
								handleClose();
							}}
							endIcon={
								<img
									src={closeIcon}
									height="100%"
									width="100%"
									alt="close modal"
								/>
							}
						/>
					</Box>
					{/* <Typography
						variant="h6"
						component="div"
						sx={{
							fontWeight: 700,
							textAlign: "center",
							textTransform: "capitalize",
						}}
					>
						claim discount
					</Typography> */}
				</DialogTitle>
				<DialogContent
					sx={{
						paddingLeft: "2rem",
						paddingRight: "2rem",
					}}
				>
					<Box
						sx={{
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							marginBottom: "2rem",
							width: "30rem",
						}}
					>
						<Box sx={successIconContainerStyle}>
							<img
								src={successIcon}
								alt="success icon"
								width="100%"
								height="auto"
							/>
						</Box>

						<Typography
							variant="h5"
							sx={{
								...textStyle,
								textTransform: "capitalize",
								color: "success.main",
							}}
						>
							congratulations
						</Typography>

						<Typography variant="body1">
							You have successfully proceessed{" "}
							<Typography
								variant="body1"
								sx={{ color: "secondary.main" }}
								component="span"
							>
								{`${discountDetails?.discount}%`}
							</Typography>
						</Typography>
						<Typography variant="body1">
							<Typography
								variant="body1"
								sx={{ color: "secondary.main" }}
								component="span"
							>{`(${currencySymbolMap?.[region?.region]}${numberFormatter(
								discountDetails?.saving || 0
							)}) discount`}</Typography>{" "}
							for
						</Typography>
						<Typography variant="body1" sx={textStyle}>
							{discountDetails?.recipient_username?.toUpperCase()}
						</Typography>

						<Typography variant="body1">Total amount receivable is</Typography>
						<Typography variant="body1" sx={{ color: "success.main" }}>{`${
							currencySymbolMap?.[region?.region]
						}${numberFormatter(discountDetails?.amountPaid || 0)}`}</Typography>
					</Box>

					<Box>
						<Button
							variant="contained"
							onClick={() => {
								localStorage.removeItem(VERIFIED_USER_DETAILS);
								navigate("/partner-admin/discount-claim");
							}}
							sx={{ py: "1rem" }}
							fullWidth
						>
							finish
						</Button>
					</Box>
				</DialogContent>
			</Dialog>
		</div>
	);
}
