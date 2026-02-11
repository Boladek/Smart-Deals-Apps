/* eslint-disable no-unused-vars */
/* eslint-disable no-param-reassign */
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "../api/httpService";
import { hashStuff, isEmpty } from "../utils/helpers/functions";
import { TOKENKEY, ROLEKEY, ROLES } from "../utils/constants";

export const login = createAsyncThunk(
    "auth/login",
    // eslint-disable-next-line consistent-return
    async (payload, { rejectWithValue }) => {
        try {
            const { extraPassword, ...rest } = payload;
            const response = await axios.post("/api/login_web", rest);
            const sigma = await axios.get("/api/customer/fpk", {
                params: {
                    username: rest.username,
                    password: hashStuff({
                        username: rest.username,
                        password: extraPassword,
                    }).hash512,
                    bizFrom: "SMARTDEALS",
                    deviceType: "web",
                    region: "NG",
                    accountType: response?.data?.data?.accountType,
                },
            });

            // console.log(response);
            if (response.data.data.accessToken) {
                localStorage.setItem(
                    "accessToken",
                    response?.data?.data?.accessToken,
                );
            }
            if (sigma?.data?.private_key) {
                localStorage.setItem("sigma", sigma?.data?.private_key);
            }

            return {
                ...response.data,
                accountType: response?.data?.data?.accountType?.toLowerCase(),
            };
        } catch (error) {
            if (error.response) {
                return rejectWithValue(error.response.data.message);
            }
            if (error.request) {
                return rejectWithValue("Network Error");
            }
            if (error.message) {
                return rejectWithValue(error.message);
            }
        }
    },
);

const authSlice = createSlice({
    name: "auth",
    initialState: {
        isAuthenticated: false,
        isProcessing: false,
        isLoggingOut: false,
        user: {},
        role: "",
        region: {
            name: "Nigeria",
            region: "NG",
            region_logo:
                "https://doc.smartdeals.com.ng/files/region/NG/region.jpg",
            iso_name: "NGA",
            list: 1,
        },
        message: "",
        error: "",
        bizFrom: "SMARTDEALS",
    },
    reducers: {
        logout(state, action) {
            state.isProcessing = false;
            state.isLoggingOut = false;
            state.isAuthenticated = false;
            state.user = {};
            localStorage.clear();
            window.location = "/partner-admin/login";
        },
        loginSuccess(state, action) {
            state.isProcessing = false;
            state.isAuthenticated =
                !isEmpty(action.payload) && !!localStorage.getItem(TOKENKEY);
            state.user = action.payload;
            state.message = "";
            state.error = "";
            state.message = action.payload.message;
            // state.region.region = action.payload.region || "NG";
            // state.region.region_logo =
            // 	action.payload.region_logo ||
            // 	"https://doc.smartdeals.com.ng/files/region/NG/region.jpg";
            state.role = action.payload.role;
        },
        setRegion(state, action) {
            state.region.name = action.payload.name;
            state.region.region =
                action.payload.short_name || action.payload.region;
            state.region.short_name =
                action.payload.short_name || action.payload.region;
            state.region.region_logo =
                action.payload.region_logo || action.payload.logo;
            state.region.iso_name = action.payload.iso_name;
            state.region.list = action.payload.list;
        },
        setBizfrom(state, action) {
            state.bizFrom = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state, action) => {
                state.isProcessing = true;
                state.error = null;
            })
            .addCase(login.fulfilled, async (state, action) => {
                await localStorage.setItem(ROLEKEY, ROLES.PARTNER);
                await localStorage.setItem(
                    "user",
                    JSON.stringify(action?.payload?.data),
                );
                state.isProcessing = false;
                state.isAuthenticated = !isEmpty(action.payload.data);
                state.error = null;
                state.user = action.payload.data;
                state.message = action.payload.message;
                // state.region?.region = action.payload.data.region;
                // state.region?.region_logo = action.payload.data.region_logo;
            })
            .addCase(login.rejected, (state, action) => {
                state.isProcessing = false;
                state.error = action.payload;
            });
    },
});

export const { logout, loginSuccess, setRegion, setBizfrom } =
    authSlice.actions;

export default authSlice.reducer;
