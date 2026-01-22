import { useState } from "react";
import styled from "styled-components";

import {
	Typography,
	ExpandCircleDownIcon,
	MuiAccordion,
	MuiAccordionSummary,
	MuiAccordionDetails,
	styled as muiStyled,
	Skeleton,
} from "./muiComponents";

const Accordion = muiStyled((props) => (
	<MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme, expanded }) => ({
	marginBottom: "1rem",
	borderRadius: "1.875rem",
	"&:before": {
		display: "none",
	},
	...(expanded && {
		backgroundColor: theme.palette.primary.main,
		color: "#fff",
	}),
}));

const AccordionSummary = muiStyled(({ expanded, ...otherProps }) => (
	<MuiAccordionSummary
		expandIcon={
			<ExpandCircleDownIcon
				sx={{
					fontSize: "2.5rem",
					// color: "#000", fillColor: "#fff"

					...(expanded && { transform: "rotate(90deg)" }),
					transition: "fill 200ms cubic-bezier(0.4, 0, 0.2, 1) 0ms",
				}}
			/>
		}
		{...otherProps}
	/>
))(({ theme, expanded }) => ({
	backgroundColor: "#fff",
	flexDirection: "row-reverse",
	"& .MuiAccordionSummary-expandIconWrapper": {
		transform: "rotate(-90deg)",
	},
	"& .MuiAccordionSummary-expandIconWrapper.Mui-expanded": {
		backgroundColor: `#fff !important`,
		borderRadius: "50%",
	},
	"& .MuiAccordionSummary-content": {
		marginLeft: theme.spacing(1),
	},
	borderRadius: "1.875rem",
	...(expanded && {
		backgroundColor: theme.palette.primary.main,
		color: "#fff",
		"& .MuiAccordionSummary-expandIconWrapper.Mui-expanded": {
			transform: "rotate(-90deg)",
			backgroundColor: `#fff !important`,
			borderRadius: "50%",
		},
	}),
}));

const AccordionDetails = muiStyled(MuiAccordionDetails)(({ theme }) => ({
	padding: theme.spacing(2),
	paddingTop: 0,
	lineHeight: 1,
	mb: 1,
	whiteSpace: "pre-line",
}));

const FaqDetails = ({ data, loading }) => {
	const [expanded, setExpanded] = useState("panel0");

	const handleChange = (panel) => (event, newExpanded) => {
		setExpanded(newExpanded ? panel : false);
	};

	return (
		<FaqsContainer>
			<div>
				{loading &&
					[...new Array(10).fill("")]?.map((_item, index) => (
						<Skeleton
							variant="rounded"
							sx={{ width: "100%", borderRadius: "1.875rem", mb: "1rem" }}
							height={48}
							key={index}
						/>
					))}

				{!loading &&
					data?.map((item, index) => (
						<Accordion
							expanded={expanded === `panel${index}`}
							onChange={handleChange(`panel${index}`)}
							key={item.id}
						>
							<AccordionSummary
								aria-controls={`panel${index}d-content`}
								id={`panel${index}d-header`}
								expanded={expanded === `panel${index}`}
							>
								<Typography>{item?.question}</Typography>
							</AccordionSummary>
							<AccordionDetails>
								<Typography>{item?.answer}</Typography>
							</AccordionDetails>
						</Accordion>
					))}
			</div>
		</FaqsContainer>
	);
};

export default FaqDetails;

const FaqsContainer = styled.div`
	width: 33.75rem;
	height: 21rem;
	max-width: 80%;
	overflow: scroll;
	scrollbar-width: none; /* Firefox */
	-ms-overflow-style: none; /* IE and Edge */

	&::-webkit-scrollbar {
		width: 0;
	}
	&::-webkit-scrollbar-thumb {
		background-color: #888;
		border-radius: 3px;
	}
`;
