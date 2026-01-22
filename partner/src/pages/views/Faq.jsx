import { useEffect } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { useQuery } from "react-query";

import { Box, Typography } from "../../components/common/muiComponents";
import Loader from "../../components/common/FullSpinLoader";
import Container from "../../components/common/Container";
import FaqDetails from "../../components/common/FaqDetails";
import { fetchFaqs } from "../../api/common/request";
import { ROLES } from "../../utils/constants";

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
	padding: "1rem",
};

const mainTextStyle = {
	textAlign: "center",
	marginBottom: { md: "2rem", xs: "1rem" },
	textTransform: "uppercase",
};

const Faq = () => {
	const { region } = useSelector((state) => state.auth);

	const {
		isLoading,
		data: faqData = [],
		isError: faqsError,
		error: faqsErrorMessage,
	} = useQuery(
		["get-partner-faqs"],
		() => fetchFaqs({ region: region?.region, accountType: ROLES.PARTNER }),
		{
			select: (data) => data?.data,
			staleTime: Infinity,
		}
	);

	useEffect(() => {
		if (faqsError) {
			if (faqsErrorMessage.response) {
				toast.error(faqsErrorMessage.response.data?.message);
			} else if (faqsErrorMessage.request) {
				toast.error("Internal Server Error");
			} else {
				toast.error("Error", faqsErrorMessage.message);
			}
		}
	}, [faqsError, faqsErrorMessage]);

	if (isLoading) {
		return <Loader />;
	}

	return (
		<Container>
			<Box sx={mainContainerStyles}>
				<Box sx={flexContainer}>
					<Box sx={formContainerStyles}>
						<Typography variant="h3" component="h2" sx={mainTextStyle}>
							faqs
						</Typography>

						<Box sx={{ display: "flex", justifyContent: "center" }}>
							<FaqDetails data={faqData} loading={isLoading} />
						</Box>
					</Box>
				</Box>
			</Box>
		</Container>
	);
};

export default Faq;
