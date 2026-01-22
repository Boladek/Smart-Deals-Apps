import { useState, useEffect, useMemo } from "react";
import styled from "styled-components";
import { useQuery } from "react-query";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

import {
	Typography,
	TextField,
	Box,
} from "../../components/common/muiComponents";
import DiscountsClaimedTable from "../../components/common/DiscountsClaimedTable";
import {
	fetchPartnerDiscountHistory,
	fetchAgentDiscountHistory,
} from "../../api/partner";
import { newDateFormatter } from "../../utils/helpers/functions";

const DiscountHistory = () => {
	const [startDate, setStartDate] = useState(null);
	const [endDate, setEndDate] = useState(null);
	const [searchTerm, setSearchTerm] = useState("");

	const { user, region } = useSelector((state) => state.auth);

	const {
		data: partnerDiscountHistory = [],
		isLoading: partnerDiscountHistoryLoading,
		isError: partnerDiscountHistoryError,
		error: partnerDiscountHistoryErrorMessage,
	} = useQuery(
		[
			"fetch-partner-discount-history",
			user?.partnerID,
			user?.username,
			startDate,
			endDate,
		],
		() =>
			fetchPartnerDiscountHistory({
				region: region?.region,
				partnerID: user?.partnerID,
				username: user?.username,
				...(startDate && endDate
					? {
							sdate: newDateFormatter(startDate, "yyyy-MM-dd"),
							edate: newDateFormatter(endDate, "yyyy-MM-dd"),
						}
					: {}),
			}),
		{
			select: (data) => {
				return data?.data;
			},
			staleTime: Infinity,
			enabled: user?.agent === 0,
		}
	);

	const {
		data: agentDiscountHistory = [],
		isLoading: agentDiscountHistoryLoading,
		isError: agentDiscountHistoryError,
		error: agentDiscountHistoryErrorMessage,
	} = useQuery(
		[
			"fetch-agent-discount-history",
			user?.partnerID,
			user?.username,
			startDate,
			endDate,
		],
		() =>
			fetchAgentDiscountHistory({
				region: region?.region,
				partnerID: user?.partnerID,
				username: user?.username,
				...(startDate && endDate
					? {
							sdate: newDateFormatter(startDate, "yyyy-MM-dd"),
							edate: newDateFormatter(endDate, "yyyy-MM-dd"),
						}
					: {}),
			}),
		{
			select: (data) => {
				return data?.data;
			},
			staleTime: Infinity,
			enabled: user?.agent === 1,
		}
	);

	useEffect(() => {
		if (partnerDiscountHistoryError) {
			if (partnerDiscountHistoryErrorMessage.response) {
				toast.error(partnerDiscountHistoryErrorMessage.response.data?.message);
			} else if (partnerDiscountHistoryErrorMessage.request) {
				toast.error("Internal Server Error");
			} else {
				toast.error("Error", partnerDiscountHistoryErrorMessage.message);
			}
		}
		if (agentDiscountHistoryError) {
			if (agentDiscountHistoryErrorMessage.response) {
				toast.error(agentDiscountHistoryErrorMessage.response.data?.message);
			} else if (agentDiscountHistoryErrorMessage.request) {
				toast.error("Internal Server Error");
			} else {
				toast.error("Error", agentDiscountHistoryErrorMessage.message);
			}
		}
	}, [
		partnerDiscountHistoryError,
		partnerDiscountHistoryErrorMessage,
		agentDiscountHistoryError,
		agentDiscountHistoryErrorMessage,
	]);

	const displayedPartnerDiscount = useMemo(() => {
		if (searchTerm) {
			return partnerDiscountHistory.filter((item) => {
				return (
					item.attendant?.toLowerCase().includes(searchTerm.toLowerCase()) ||
					item.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
					item.paymentMethod
						?.toLowerCase()
						.includes(searchTerm.toLowerCase()) ||
					`${item.bill}`?.toLowerCase().includes(searchTerm.toLowerCase())
				);
			});
		}
		return partnerDiscountHistory;
	}, [partnerDiscountHistory, searchTerm]);

	const displayedAgentDiscount = useMemo(() => {
		if (searchTerm) {
			return agentDiscountHistory.filter((item) => {
				return (
					item.attendant?.toLowerCase().includes(searchTerm.toLowerCase()) ||
					item.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
					item.paymentMethod
						?.toLowerCase()
						.includes(searchTerm.toLowerCase()) ||
					`${item.bill}`?.toLowerCase().includes(searchTerm.toLowerCase())
				);
			});
		}
		return agentDiscountHistory;
	}, [agentDiscountHistory, searchTerm]);

	return (
		<Container>
			<Box
				sx={{ display: "flex", justifyContent: "space-between", mb: "1rem" }}
			>
				<Typography variant="h4">Discount History</Typography>
			</Box>

			<SearchContainer>
				<DatePicker
					label="State date"
					value={startDate}
					onChange={(newValue) => setStartDate(newValue)}
				/>

				<DatePicker
					label="End date"
					value={endDate}
					onChange={(newValue) => setEndDate(newValue)}
				/>

				<TextField
					label="Search reports"
					value={searchTerm}
					onChange={(e) => setSearchTerm(e.target.value)}
				/>
			</SearchContainer>

			<Typography variant="body1" gutterBottom>
				Default result shows the most recent data over two (2) weeks. Use the
				calendars to change the result date range
			</Typography>
			{user?.agent === 0 && (
				<DiscountsClaimedTable
					data={displayedPartnerDiscount}
					loading={partnerDiscountHistoryLoading}
				/>
			)}
			{user?.agent === 1 && (
				<DiscountsClaimedTable
					data={displayedAgentDiscount}
					loading={agentDiscountHistoryLoading}
				/>
			)}
		</Container>
	);
};

export default DiscountHistory;

const Container = styled.div`
	padding: 2rem 4rem;

	@media (max-width: 768px) {
		padding: 2rem;
	}
`;

const SearchContainer = styled.div`
	display: flex;
	align-items: center;
	gap: 1rem;
	margin-bottom: 2rem;
	justify-content: flex-end;
`;
