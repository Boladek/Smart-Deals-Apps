import * as React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import Button from "@mui/material/Button";
import Rating from "@mui/material/Rating";
import Divider from "@mui/material/Divider";

import closeIcon from "../../assets/icons/close-icon.svg";
import { dateFormatter } from "../../utils/helpers/functions";

const style = {
	position: "absolute",
	top: "50%",
	left: "50%",
	transform: "translate(-50%, -50%)",
	width: 400,
	bgcolor: "background.paper",
	border: "2px solid #000",
	boxShadow: 24,
	p: 4,
	outline: 0,
	maxHeight: "80vh",
	overflowY: "auto",
	borderRadius: "1rem",
};

export default function BasicModal({ open, handleClose, ratingData }) {
	return (
		<div>
			<Modal
				open={open}
				onClose={handleClose}
				aria-labelledby="modal-modal-title"
				aria-describedby="modal-modal-description"
			>
				<Box sx={style}>
					<Box
						sx={{
							display: "flex",
							justifyContent: "flex-end",
							maxWidth: "100%",
						}}
					>
						<Button
							variant="text"
							sx={{ height: "2rem", width: "2rem" }}
							onClick={handleClose}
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

					<Box>
						{ratingData?.map((rating) => (
							<Box key={rating?.id}>
								<Box sx={{ p: ".5rem 0" }}>
									<Typography variant="body2" sx={{ fontWeight: 700 }}>
										{rating?.username}
									</Typography>
									<Typography variant="body2" sx={{ fontWeight: 300 }}>
										{rating?.comment}
									</Typography>
									<Box sx={{ display: "flex" }}>
										<Rating
											name=""
											value={5}
											size="small"
											readOnly
											sx={{ mr: "1rem" }}
										/>
										<Typography variant="body2" sx={{ fontWeight: 300 }}>
											{dateFormatter(rating?.createdDate)}
										</Typography>
									</Box>
								</Box>
								<Divider />
							</Box>
						))}
					</Box>
				</Box>
			</Modal>
		</div>
	);
}
