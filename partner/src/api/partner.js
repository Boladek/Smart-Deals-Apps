import request from "./partnerHttpService";

export async function fetchPartnerDetails(payload) {
	const url = "/api/customer/fetchPartnerDetails";
	const { data } = await request.post(url, payload);
	return data;
}

export async function getUserDetails(params) {
	const url = "/api/customer/getUserDetails";
	const { data } = await request.get(url, { params });
	return data;
}

export async function getPaymentMethod(params) {
	const url = "/api/customer/getPaymentMethod";
	const { data } = await request.get(url, { params });
	return data;
}

export async function claimDiscount(payload) {
	const url = "/api/partner/claimDiscount";
	const { data } = await request.post(url, payload);
	return data;
}

export async function fetchPartnerDiscountHistory(params) {
	const url = "/api/partner/partnerDiscountHistory";
	const { data } = await request.get(url, { params });
	return data;
}

export async function fetchAgentDiscountHistory(params) {
	const url = "/api/agent/agentDiscountHistory";
	const { data } = await request.get(url, { params });
	return data;
}

export async function forgotPassword(payload) {
	const url = "/api/forgotPassword";
	const { data } = await request.post(url, payload);
	return data;
}

export async function changePassword(payload) {
	const url = "/api/changePassword";
	const { data } = await request.post(url, payload);
	return data;
}
