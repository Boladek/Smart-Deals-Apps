import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import GridViewIcon from "@mui/icons-material/GridView";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import AddCardOutlinedIcon from "@mui/icons-material/AddCardOutlined";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import TimelineIcon from "@mui/icons-material/Timeline";
import HelpIcon from "@mui/icons-material/Help";
import LockResetOutlinedIcon from "@mui/icons-material/LockResetOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import config from "../../config";

const { docsClient } = config().secrets;

export function useNavRoutes() {
    const [settingsCollapse, setSettingsCollapse] = useState(false);
    const [reportsCollapse, setReportsCollapse] = useState(false);
    const [helpCollapse, setHelpCollapse] = useState(false);
    const [walletCollapse, setWalletCollapse] = useState(false);

    const { user } = useSelector((state) => state.auth);
    const routes = useMemo(
        () => [
            {
                type: "item",
                text: "Dashboard",
                Icon: GridViewIcon,
                linkTo: "/partner-admin/dashboard",
                match: ["/partner-admin/dashboard"],
            },
            ...(Number(user.discountStatus) === 1
                ? [
                      {
                          type: "item",
                          text: "Claim Discount",
                          Icon: GridViewIcon,
                          linkTo: "/partner-admin/discount-claim",
                          match: ["/partner-admin/discount-claim"],
                      },
                  ]
                : []),
            {
                type: "group",
                key: "wallet",
                title: "Wallet",
                Icon: AccountBalanceWalletOutlinedIcon,
                collapseState: walletCollapse,
                setCollapse: setWalletCollapse,
                children: [
                    {
                        type: "item",
                        text: "Transfer",
                        Icon: AddCardOutlinedIcon,
                        linkTo: "/partner-admin/wallet/transfer",
                        match: ["/partner-admin/wallet/transfer"],
                    },
                    {
                        type: "item",
                        text: "Transaction History",
                        Icon: AddCardOutlinedIcon,
                        linkTo: "/partner-admin/wallet/transaction-history",
                        match: ["/partner-admin/wallet/history"],
                    },
                ],
            },

            {
                type: "group",
                key: "reports",
                title: "Reports",
                Icon: PeopleAltOutlinedIcon,
                collapseState: reportsCollapse,
                setCollapse: setReportsCollapse,
                children: [
                    {
                        type: "item",
                        text: "Discount History",
                        Icon: TimelineIcon,
                        linkTo: "/partner-admin/reports/discount-history",
                        match: ["/partner-admin/reports/discount-history"],
                    },
                ],
            },

            {
                type: "group",
                key: "help",
                title: "Help",
                Icon: PeopleAltOutlinedIcon,
                collapseState: helpCollapse,
                setCollapse: setHelpCollapse,
                children: [
                    {
                        type: "external",
                        text: "Help Center",
                        Icon: HelpIcon,
                        linkTo: `${docsClient}/help-center`,
                    },
                    {
                        type: "item",
                        text: "FAQs",
                        Icon: LockResetOutlinedIcon,
                        linkTo: "/partner-admin/help/faq",
                        match: ["/partner-admin/help/faq"],
                    },
                ],
            },

            {
                type: "group",
                key: "settings",
                title: "Settings",
                Icon: SettingsOutlinedIcon,
                collapseState: settingsCollapse,
                setCollapse: setSettingsCollapse,
                children: [
                    {
                        type: "item",
                        text: "Change Password",
                        Icon: LockResetOutlinedIcon,
                        linkTo: "/partner-admin/settings/change-password",
                        match: ["/partner-admin/settings/change-password"],
                    },
                ],
            },

            {
                type: "item",
                text: "Log out",
                Icon: LogoutOutlinedIcon,
                linkTo: "/logout",
                match: ["/logout"],
            },
        ],
        [
            reportsCollapse,
            helpCollapse,
            settingsCollapse,
            walletCollapse,
            docsClient,
        ],
    );

    return { routes };
}
