import { lazy, Suspense } from "react";
import { Route, Routes, useLocation, Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { AnimatePresence } from "framer-motion";

import Layout from "../../components/Layout/Layout";
import Loader from "../../components/common/FullSpinLoader";
import ProtectedRoutes from "../../components/common/ProtectedRoutes";
import Logout from "../../components/common/Logout";
import Login from "../views/Login";
import Transfer from "../views/Wallet/Transfer";
import TransactionHistory from "../views/Wallet/TransactionHistory";
// import AccountStatement from "../views/Wallet/AccountStatement";

const NotFound = lazy(() => import("../views/NotFoundPage/NotFoundPage"));
const ForgotPassword = lazy(() => import("../views/ForgotPassword"));
const SettingsLayout = lazy(() => import("../../components/Settings/Layout"));
const ChangePassword = lazy(() => import("../views/ChangePassword"));
const ClaimDiscountLayout = lazy(() =>
    import("../../components/ClaimDiscount/Layout"),
);
const ClaimDiscount = lazy(() => import("../views/ClaimDiscount"));
const PartnerDetails = lazy(() => import("../views/PartnerDetails"));
const CompleteDiscountClaim = lazy(() =>
    import("../views/CompleteDiscountClaim"),
);
const DiscountHistory = lazy(() => import("../views/DiscountHistory"));
const Faq = lazy(() => import("../views/Faq"));
const LandingPage = lazy(() => import("../views/LandingPage"));

const BaseRoute = () => {
    const location = useLocation();
    const { isAuthenticated } = useSelector((state) => state.auth);

    return (
        <AnimatePresence
            mode="wait"
            location={location}
            key={location.pathname}
        >
            <Routes>
                <Route
                    path="/"
                    element={
                        <Navigate
                            to={
                                isAuthenticated
                                    ? "/partner-admin/wallet/transfer"
                                    : "/partner-admin/login"
                            }
                        />
                    }
                />
                <Route path="/partner-admin" element={<Layout />}>
                    <Route
                        path="dashboard"
                        element={
                            <Suspense fallback={<Loader />}>
                                <ProtectedRoutes isAllowed={isAuthenticated}>
                                    <LandingPage />
                                </ProtectedRoutes>
                            </Suspense>
                        }
                    />

                    <Route path="login" element={<Login />} />
                    <Route
                        path="forgot-password"
                        element={
                            <Suspense fallback={<Loader />}>
                                <ForgotPassword />
                            </Suspense>
                        }
                    />

                    <Route path="discount-claim" element={<Outlet />}>
                        <Route
                            index
                            element={
                                <Suspense fallback={<Loader />}>
                                    <ProtectedRoutes
                                        isAllowed={isAuthenticated}
                                    >
                                        <ClaimDiscount />
                                    </ProtectedRoutes>
                                </Suspense>
                            }
                        />

                        <Route
                            path="partner-details"
                            element={
                                <Suspense fallback={<Loader />}>
                                    <ProtectedRoutes
                                        isAllowed={isAuthenticated}
                                    >
                                        <PartnerDetails />
                                    </ProtectedRoutes>
                                </Suspense>
                            }
                        />

                        <Route
                            path="complete-claim"
                            element={
                                <Suspense fallback={<Loader />}>
                                    <ProtectedRoutes
                                        isAllowed={isAuthenticated}
                                    >
                                        <CompleteDiscountClaim />
                                    </ProtectedRoutes>
                                </Suspense>
                            }
                        />
                    </Route>

                    <Route
                        path="reports"
                        element={
                            <Suspense fallback={<Loader />}>
                                <SettingsLayout />
                            </Suspense>
                        }
                    >
                        <Route
                            path="discount-history"
                            element={
                                <Suspense fallback={<Loader />}>
                                    <ProtectedRoutes
                                        isAllowed={isAuthenticated}
                                    >
                                        <DiscountHistory />
                                    </ProtectedRoutes>
                                </Suspense>
                            }
                        />
                    </Route>

                    <Route
                        path="wallet"
                        element={
                            <Suspense fallback={<Loader />}>
                                <SettingsLayout />
                            </Suspense>
                        }
                    >
                        <Route
                            path="transfer"
                            element={
                                <Suspense fallback={<Loader />}>
                                    <ProtectedRoutes
                                        isAllowed={isAuthenticated}
                                    >
                                        <Transfer />
                                    </ProtectedRoutes>
                                </Suspense>
                            }
                        />
                        <Route
                            path="transaction-history"
                            element={
                                <Suspense fallback={<Loader />}>
                                    <ProtectedRoutes
                                        isAllowed={isAuthenticated}
                                    >
                                        <TransactionHistory />
                                    </ProtectedRoutes>
                                </Suspense>
                            }
                        />

                        {/* <Route
                            path="account-statement"
                            element={
                                <Suspense fallback={<Loader />}>
                                    <ProtectedRoutes
                                        isAllowed={isAuthenticated}
                                    >
                                        <AccountStatement />
                                    </ProtectedRoutes>
                                </Suspense>
                            }
                        /> */}
                    </Route>

                    <Route
                        path="help"
                        element={
                            <Suspense fallback={<Loader />}>
                                <SettingsLayout />
                            </Suspense>
                        }
                    >
                        <Route
                            path="faq"
                            element={
                                <Suspense fallback={<Loader />}>
                                    <ProtectedRoutes
                                        isAllowed={isAuthenticated}
                                    >
                                        <Faq />
                                    </ProtectedRoutes>
                                </Suspense>
                            }
                        />
                    </Route>

                    <Route
                        path="settings"
                        element={
                            <Suspense fallback={<Loader />}>
                                <SettingsLayout />
                            </Suspense>
                        }
                    >
                        <Route
                            path="change-password"
                            element={
                                <Suspense fallback={<Loader />}>
                                    <ProtectedRoutes
                                        isAllowed={isAuthenticated}
                                    >
                                        <ChangePassword />
                                    </ProtectedRoutes>
                                </Suspense>
                            }
                        />
                    </Route>
                </Route>

                <Route
                    path="/logout"
                    element={
                        <Suspense fallback={<Loader />}>
                            <Logout />
                        </Suspense>
                    }
                />

                <Route
                    path="*"
                    element={
                        <Suspense fallback={<Loader />}>
                            <NotFound />
                        </Suspense>
                    }
                />
            </Routes>
        </AnimatePresence>
    );
};

export default BaseRoute;
