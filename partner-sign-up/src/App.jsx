import { ReactQueryProvider } from "./helpers/react-query";
import SignUpForm from "./pages/SignUpForm";
// import logo from "./assets/smartdeals.svg";
import redLogo from "./assets/SD-FULL-LOGO-RED.png";
import "leaflet/dist/leaflet.css";
import SelectAccount from "./pages/SelectAccount";
import { useState } from "react";

function App() {
    const [step, setStep] = useState(1);
    const [accountType, setAccountType] = useState(null);
    return (
        <ReactQueryProvider>
            <div className="h-svh flex flex-col bg-[#F5F7FB] text-[#1E1E1E] relative">
                {/* Header / Logo Section */}
                <header className="w-full py-4 px-6 flex items-center justify-between bg-white shadow-sm sticky top-0 left-0 z-50">
                    <div className="flex items-center gap-2">
                        <img
                            src={redLogo}
                            alt="Brand logo"
                            className="h-12 w-auto"
                        />
                    </div>
                    <span>SmartDeals Onboarding</span>

                    {/* Optional right side text or link */}
                    <span className="text-xs text-gray-500">
                        Welcome 👋 Let’s get you started
                    </span>
                </header>

                {/* Main Content */}
                <main className="flex-1 flex items-center justify-center md:p-4">
                    <div className="w-full bg-white md:rounded-lg border border-[#E1E5EE] md:p-6">
                        {step === 2 && (
                            <div className="mb-4 text-center">
                                <h1 className="text-lg font-semibold mb-1 capitalize">
                                    Create your{" "}
                                    {step === 2 ? accountType.name : ""} account
                                </h1>
                                <p className="text-xs text-gray-500">
                                    Fill in your details to sign up and start
                                    using the app.
                                </p>
                            </div>
                        )}

                        {step === 1 && (
                            <SelectAccount
                                gotoNext={(data) => {
                                    setStep(2);
                                    setAccountType(data);
                                }}
                            />
                        )}
                        {step === 2 && (
                            <SignUpForm
                                goBack={() => setStep(1)}
                                accountType={accountType?.code}
                            />
                        )}

                        {/* <SignUpForm /> */}
                    </div>
                </main>

                {/* Footer */}
                <footer className="w-full py-4 px-6 text-center text-[11px] text-gray-500 bg-white border-t border-[#E1E5EE]">
                    <p>
                        &copy; {new Date().getFullYear()} SmartDeals. All rights
                        reserved.
                    </p>
                </footer>
            </div>
        </ReactQueryProvider>
    );
}

export default App;
