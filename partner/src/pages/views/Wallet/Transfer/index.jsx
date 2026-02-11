import { useState } from "react";
import Container from "../../../../components/common/Container";
import { AccountInformation } from "./AccountInformation";
import { PaymentConfirmation } from "./PaymentConfirmation";
import { Box } from "@mui/material";
import { SelectTransferOption } from "./SelectTransferOption";
import { OTPInput } from "./OTPInput";

const Transfer = () => {
    const [step, setStep] = useState(1);
    const [form, setForm] = useState({});

    return (
        <Box className="p-8">
            <Box className="max-w-xl rounded-lg mx-auto p-8  shadow-2xl">
                {step === 1 && (
                    <SelectTransferOption
                        gotoNext={() => setStep(2)}
                        handleForm={(data) =>
                            setForm((prev) => ({ ...prev, ...data }))
                        }
                        form={form}
                    />
                )}
                {step === 2 && (
                    <AccountInformation
                        gotoNext={() => setStep(3)}
                        goBack={() => setStep(1)}
                        handleForm={(data) =>
                            setForm((prev) => ({ ...prev, ...data }))
                        }
                        form={form}
                    />
                )}

                {step === 3 && (
                    <PaymentConfirmation
                        goBack={() => setStep(2)}
                        handleForm={(data) =>
                            setForm((prev) => ({ ...prev, ...data }))
                        }
                        gotoNext={() => setStep(4)}
                        form={form}
                    />
                )}
                {step === 4 && (
                    <OTPInput
                        goBack={() => setStep(3)}
                        form={form}
                        reset={() => {
                            setStep(1);
                            setForm({});
                        }}
                    />
                )}
            </Box>
        </Box>
    );
};

export default Transfer;
