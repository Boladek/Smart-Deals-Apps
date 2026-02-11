import { useEffect, useMemo, useState, useCallback } from "react";
import { useForm, Controller } from "react-hook-form";
import {
    Box,
    Typography,
    Button,
    CircularProgress,
} from "../../../../components/common/muiComponents";
import { LinearProgress } from "@mui/material";
import Select from "react-select";
import {
    useGetBanks,
    useGetTransferCategory,
    useGetCharge,
    useCheckIfUsernameExists,
    useGetBankBeneficiaries,
    useGetWalletBeneficiaries,
    useResolveBankDetails,
} from "../../../../hooks/useTransferHooks";
import { toast } from "react-toastify";
import { FaUserCircle } from "react-icons/fa";
import { BaseInput } from "../../../../components/common/BaseInput";
import { CustomSelect } from "../../../../components/common/CustomSelect";
import {
    IoArrowBackCircleOutline,
    IoCheckmarkCircleOutline,
} from "react-icons/io5"; // Added icons for each row
import config from "../../../../config";
import { useSelector } from "react-redux";
import { formatNumber } from "../../../../utils/helpers/functions";
import { SideDrawer } from "../../../../components/common/SideDrawer";
import { be } from "date-fns/locale";

const styles = {
    control: (base, state) => ({
        ...base,
        minHeight: "56px",
        padding: "4px 8px",
        borderRadius: "4px",
        borderColor: state.isFocused ? "#e42026" : "#c4c4c4",
        boxShadow: state.isFocused ? "0 0 0 1px #e42026" : "none",
        "&:hover": {
            borderColor: "#e42026",
        },
    }),
    valueContainer: (base) => ({
        ...base,
        padding: "8px 12px",
    }),
    input: (base) => ({
        ...base,
        margin: 0,
        padding: 0,
    }),
    indicatorsContainer: (base) => ({
        ...base,
        paddingRight: "8px",
    }),
    placeholder: (base) => ({
        ...base,
        color: "#9e9e9e",
    }),
    option: (provided, state) => ({
        ...provided,
        backgroundColor: state.isFocused ? "#e42026" : "white",
        color: state.isFocused ? "#fff" : "#000",
        fontSize: "12px",
        padding: "5px",
    }),
    menuList: (provided) => ({
        ...provided,
        backgroundColor: "white",
        padding: 0,
        borderRadius: "8px",
        zIndex: 10,
    }),
};

export const AccountInformation = ({ gotoNext, handleForm, form, goBack }) => {
    const { user } = useSelector((state) => state.auth);
    const [searchTerm, setSearchTerm] = useState("");
    const [open, setOpen] = useState(false);
    const { data: banksData, isLoading: banksLoading } = useGetBanks();
    const { mutateAsync: checkUsernameExists, isLoading } =
        useCheckIfUsernameExists();
    const { mutateAsync: getCharge, isLoading: gettingCharge } = useGetCharge();
    const { data: categories, isLoading: gettingTransferCategories } =
        useGetTransferCategory();
    const {
        data: bankBeneficiaries = [],
        isLoading: gettingBankBeneficiaries,
    } = useGetBankBeneficiaries();
    const {
        data: walletBeneficiaries = [],
        isLoading: gettingWalletBeneficiaries,
    } = useGetWalletBeneficiaries();

    const banks = useMemo(
        () => (Array.isArray(banksData) ? banksData : banksData?.data ?? []),
        [banksData],
    );

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors, touched },
        control,
        watch,
    } = useForm({
        defaultValues: form,
    });

    const isBank = form?.target === "bank";
    const isWallet = form?.target === "wallet";
    const accountNumber = watch("accountNumber");
    const bankCode = watch("bankCode");

    const {
        data: accountDetails,
        isLoading: gettingAccountDetails,
        error,
        isError,
    } = useResolveBankDetails({
        accountNumber: accountNumber,
        bankCode: config().secrets.isDev ? "001" : bankCode,
    });

    useEffect(() => {
        if (bankCode) {
            const selected = banks.find(
                (b) => String(b.iCode) === String(bankCode),
            );
            setValue("bankCode", bankCode);
            setValue("bankName", selected?.bankName || "");
            setValue("sortCode", selected?.iCode || "");
        }
    }, [bankCode, setValue, banks]);

    const categoryOptions = useMemo(
        () =>
            (categories || []).map((c) => ({
                value: c.code,
                label: c.name,
                image: c.icon,
            })),
        [categories],
    );

    const bankOptions = useMemo(
        () =>
            (banks || []).map((bank) => ({
                value: bank.iCode,
                label: bank.bankName,
            })),
        [banks],
    );

    const onSubmit = async (values) => {
        let totalAmount = 0;
        let recipientFullName;
        try {
            if (isWallet) {
                const recipient = await checkUsernameExists({
                    recipient_username: values.recipient_username,
                });
                recipientFullName = recipient?.fullName;
            }
            if (isBank) {
                const res = await getCharge({ amount: values.amount });
                totalAmount = Number(res.charge) + Number(values.amount);
            }
            handleForm({ ...values, totalAmount, recipientFullName });
            gotoNext();
        } catch (err) {
            toast.error(err?.response?.data?.message || "An error occurred");
        }
    };

    const handleBankBeneficiary = useCallback(
        (data) => {
            setValue("accountNumber", data.accountNumber);
            setValue("accountName", data.accountName);
            setValue("bankCode", data.bankCode);
            setValue("bankName", data?.bankName || "");
            setValue("sortCode", data?.sortCode || "");
            setOpen(false);
        },
        [setValue],
    );

    useEffect(() => {
        if (!accountDetails || !accountDetails.data) return;
        setValue("accountName", accountDetails.data.account_name);
    }, [accountDetails, setValue]);

    const handleWalletBeneficiary = useCallback(
        (data) => {
            setValue("recipient_username", data.recipient_username);
            setOpen(false);
        },
        [setValue],
    );

    const selectedCategoryOption = useMemo(() => {
        if (!form.transferCategoryCode) return null;
        return (
            categoryOptions.find(
                (opt) => opt.value === form.transferCategoryCode,
            ) || null
        );
    }, [categoryOptions, form.transferCategoryCode]);

    const filteredWalletBeneficiaries = useMemo(() => {
        if (!searchTerm) return walletBeneficiaries;
        return walletBeneficiaries.filter((beneficiary) =>
            beneficiary?.recipient_username
                ?.toLowerCase()
                .includes(searchTerm?.toLowerCase()),
        );
    }, [searchTerm, walletBeneficiaries]);

    const filteredBankBeneficiaries = useMemo(() => {
        if (!searchTerm) return bankBeneficiaries;
        return bankBeneficiaries.filter((beneficiary) =>
            beneficiary?.accountName
                ?.toLowerCase()
                .includes(searchTerm?.toLowerCase()),
        );
    }, [searchTerm, bankBeneficiaries]);

    return (
        <Box>
            <Typography variant="h6" align="center">
                Account Details
            </Typography>
            <Box
                component="form"
                // sx={{ p: { md: "2rem", xs: "1rem" } }}
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-4 mt-4"
            >
                <Box className="flex justify-center">
                    <button
                        onClick={() => setOpen(true)}
                        className="text-amber-600 border p-2 text-sm px-8 rounded-lg"
                    >
                        Select Beneficiary
                    </button>
                </Box>
                {isBank && (
                    <Box sx={{ display: "grid", gap: "1rem" }}>
                        <CustomSelect
                            label="Select Bank"
                            name="bankCode"
                            id="bankCode"
                            control={control}
                            options={bankOptions}
                            error={!!errors.bankCode}
                            errorText={errors.bankCode?.message}
                            rules={{ required: "Bank is required" }}
                            isLoading={banksLoading}
                        />

                        <BaseInput
                            label="Account Number"
                            id="accountNumber"
                            name="accountNumber"
                            {...register("accountNumber", {
                                required: "Account number is required",
                                maxLength: {
                                    value: 10,
                                    message: "Max length is 10",
                                },
                            })}
                            maxLength={10}
                            error={!!errors.accountNumber}
                            errorText={errors?.accountNumber?.message}
                        />
                        {gettingAccountDetails && <LinearProgress />}

                        {accountDetails?.data?.account_name && (
                            <Box className="p-3 border border-gray-100 rounded-lg bg-gray-50 flex justify-between items-center">
                                <Typography
                                    variant="body2"
                                    className="font-bold text-green-700 truncate"
                                >
                                    Account Name:{" "}
                                    {accountDetails.data.account_name}
                                </Typography>
                            </Box>
                        )}
                    </Box>
                )}

                {isWallet && (
                    <Box className="space-y-1">
                        <BaseInput
                            label="Enter recipient member ID, username or email address"
                            id="recipient_username"
                            name="recipient_username"
                            {...register("recipient_username", {
                                required: "Recipient username is required",
                            })}
                            error={!!errors.recipient_username}
                            errorText={errors.recipient_username?.message}
                        />
                    </Box>
                )}

                <Box>
                    <p className="mb-2 text-sm text-amber-600">
                        Wallet Balance:{" "}
                        <strong>₦ {formatNumber(user?.walletBalance)}</strong>
                    </p>
                    <BaseInput
                        label="Amount"
                        id="amount"
                        name="amount"
                        {...register("amount", {
                            required: "Amount is required",
                            min: {
                                value: 500,
                                message: "Minimum amount is 500",
                            },
                        })}
                        error={!!errors.amount}
                        errorText={errors.amount?.message}
                    />
                    <p className="pt-2 text-sm text-amber-600">
                        You have a transfer limit of:{" "}
                        <strong>
                            ₦ {formatNumber(user?.wallet_transfer_balance)}
                        </strong>
                    </p>
                    <p className="pt-1 text-sm text-amber-600">
                        Maximum amount per transaction:{" "}
                        <strong>
                            ₦ {formatNumber(user?.wallet_transfer_limit)}
                        </strong>
                    </p>
                </Box>

                <Box>
                    <Controller
                        name="transferCategoryCode"
                        control={control}
                        // rules={{
                        //     required: "Category selection is required",
                        // }}
                        render={({ field }) => (
                            <Select
                                value={selectedCategoryOption}
                                onChange={(opt) => {
                                    setValue(
                                        "transferCategoryCode",
                                        opt?.value || "",
                                    );
                                }}
                                {...field}
                                options={categoryOptions}
                                // name="transferCategoryCode"
                                isLoading={gettingTransferCategories}
                                placeholder="Select transfer category"
                                isClearable
                                isSearchable
                                styles={styles}
                                components={{ Option: customOption }}
                                getOptionLabel={(e) => (
                                    <div
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                        }}
                                    >
                                        {e.image && (
                                            <img
                                                src={e.image}
                                                alt={e.label}
                                                style={{
                                                    width: 20,
                                                    height: 20,
                                                    marginRight: 10,
                                                }}
                                            />
                                        )}
                                        <span>{e.label}</span>
                                    </div>
                                )}
                                // Apply validation here:
                            />
                        )}
                    />

                    {/* {errors?.transferCategoryCode && (
                        <Typography
                            variant="body2"
                            color="error"
                            sx={{ fontSize: "0.75rem" }}
                        >
                            {errors.transferCategoryCode?.message}
                        </Typography>
                    )} */}
                </Box>

                <BaseInput
                    label="Narration"
                    id="narration"
                    name="narration"
                    {...register("narration")}
                />

                <label
                    style={{
                        display: "flex",
                        gap: 8,
                        alignItems: "center",
                    }}
                >
                    <input
                        type="checkbox"
                        name="saveBeneficiary"
                        {...register("saveBeneficiary")}
                        // checked={formik?.values?.saveBeneficiary}
                        // onChange={formik.handleChange}
                    />
                    Save beneficiary
                </label>

                <Box className="mt-4 gap-4 flex justify-between">
                    <Button
                        variant="outlined"
                        color="primary"
                        onClick={goBack}
                        className="flex items-center gap-2 flex-1"
                        sx={{ padding: "1rem", mt: "1.5rem" }}
                    >
                        <IoArrowBackCircleOutline className="text-lg" />
                        Go Back
                    </Button>
                    <Button
                        variant="contained"
                        color="primary"
                        className="flex items-center gap-2 flex-1"
                        type="submit"
                        disabled={isLoading}
                        sx={{ padding: "1rem", mt: "1.5rem" }}
                    >
                        {isLoading || gettingCharge ? (
                            <CircularProgress
                                size={20}
                                style={{ color: "white" }}
                            />
                        ) : (
                            <>
                                <IoCheckmarkCircleOutline className="text-lg" />
                                Proceed
                            </>
                        )}
                    </Button>
                </Box>
            </Box>

            {open && (
                <SideDrawer
                    handleClose={() => setOpen(false)}
                    title="Beneficiary Details"
                >
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <p className="text-center font-bold text-xl">
                                Select Beneficiary
                            </p>
                            <div>
                                <input
                                    value={searchTerm}
                                    onChange={(e) =>
                                        setSearchTerm(e.target.value)
                                    }
                                    placeholder="Search by name"
                                    type="search"
                                    className="border-b w-full p-2"
                                />
                            </div>
                        </div>
                        {gettingBankBeneficiaries ||
                        gettingWalletBeneficiaries ? (
                            <Box className="p-4 flex justify-center">
                                <CircularProgress />
                            </Box>
                        ) : (
                            <Box className="space-y-2">
                                {isBank &&
                                    filteredBankBeneficiaries.map((item) => (
                                        <Box
                                            className="flex gap-4 items-center border rounded-md px-4 py-2 hover:bg-primary/10 cursor-pointer"
                                            onClick={() =>
                                                handleBankBeneficiary(item)
                                            }
                                        >
                                            <FaUserCircle
                                                style={{ fontSize: 28 }}
                                            />
                                            <Box>
                                                <p className="text-sm">
                                                    {item.accountName}
                                                </p>
                                                <p className="text-xs">
                                                    {item.accountNumber}
                                                </p>
                                            </Box>
                                        </Box>
                                    ))}

                                {isWallet &&
                                    filteredWalletBeneficiaries.map((item) => (
                                        <Box
                                            className="flex gap-4 items-center border rounded-md px-4 py-2 hover:bg-primary/10 cursor-pointer"
                                            onClick={() =>
                                                handleWalletBeneficiary(item)
                                            }
                                        >
                                            <FaUserCircle
                                                style={{ fontSize: 28 }}
                                            />
                                            <Box>
                                                <p className="text-sm">
                                                    {item.recipient_username}
                                                </p>
                                                <p className="text-xs">
                                                    {item.recipient_memberId}
                                                </p>
                                            </Box>
                                        </Box>
                                    ))}
                            </Box>
                        )}
                    </div>
                </SideDrawer>
            )}
        </Box>
    );
};

const customOption = (props) => {
    const { data, innerRef, innerProps } = props;
    return (
        <div
            ref={innerRef}
            {...innerProps}
            style={{ display: "flex", alignItems: "center" }}
            className="p-2 border-b"
        >
            {data.image && (
                <img
                    src={data.image}
                    alt={data.label}
                    style={{ width: 20, height: 20, marginRight: 10 }}
                />
            )}
            <span>{data.label}</span>
        </div>
    );
};
