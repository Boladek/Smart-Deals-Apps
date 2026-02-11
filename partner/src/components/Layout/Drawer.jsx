import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { styled, useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import Box from "@mui/material/Box";
import MuiDrawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import Toolbar from "@mui/material/Toolbar";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Collapse from "@mui/material/Collapse";
import Tooltip from "@mui/material/Tooltip";

import ArrowDropDownOutlinedIcon from "@mui/icons-material/ArrowDropDownOutlined";
import ArrowDropUpOutlinedIcon from "@mui/icons-material/ArrowDropUpOutlined";

import DrawerItem from "./DrawerItem";
import DrawerItemExternal from "./DrawerItemExternal";
import { drawerWidth } from "../../utils/constants";
import config from "../../config";
import { useSelector } from "react-redux";
import { useNavRoutes } from "./Navroutes";

const openedMixin = (theme) => ({
    width: drawerWidth,
    transition: theme.transitions.create("width", {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
    }),
    overflowX: "hidden",
});

const closedMixin = (theme) => ({
    transition: theme.transitions.create("width", {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: "hidden",
    width: `calc(${theme.spacing(7)} + 1px)`,
    [theme.breakpoints.up("sm")]: {
        width: `calc(${theme.spacing(8)} + 1px)`,
    },
});

const Drawer = styled(MuiDrawer, {
    shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: "nowrap",
    boxSizing: "border-box",
    ...(open && {
        ...openedMixin(theme),
        "& .MuiDrawer-paper": openedMixin(theme),
    }),
    ...(!open && {
        ...closedMixin(theme),
        "& .MuiDrawer-paper": closedMixin(theme),
    }),
}));

const CollapibleContent = styled(Box)({
    marginLeft: ".5rem",
});

function isPathIn(item, pathname) {
    if (!item) return false;
    if (item.linkTo && pathname.startsWith(item.linkTo)) return true;
    if (
        Array.isArray(item.match) &&
        item.match.some((m) => pathname.startsWith(m))
    )
        return true;
    if (
        Array.isArray(item.children) &&
        item.children.some((c) => isPathIn(c, pathname))
    )
        return true;
    return false;
}

function isActiveRoute(route, pathname) {
    if (!route) return false;
    if (
        Array.isArray(route.match) &&
        route.match.some((m) => pathname.startsWith(m))
    )
        return true;
    if (route.linkTo && pathname.startsWith(route.linkTo)) return true;
    return false;
}

const AdminDrawer = ({ open, setOpen }) => {
    const { user } = useSelector((state) => state.auth);
    const [itemOnHover, setItemOnHover] = useState(null);

    // Collapses
    const [settingsCollapse, setSettingsCollapse] = useState(false);
    const [reportsCollapse, setReportsCollapse] = useState(false);
    const [helpCollapse, setHelpCollapse] = useState(false);
    const [walletCollapse, setWalletCollapse] = useState(false);

    const theme = useTheme();
    const location = useLocation();
    const pathname = location.pathname;

    const showDrawer = useMediaQuery(theme.breakpoints.up("md"));

    // ✅ ROUTES CONFIG

    const { routes } = useNavRoutes();

    useEffect(() => {
        const handleResize = () => {
            if (!showDrawer) return;
            if (window.innerWidth < 960) setOpen(false);
            else setOpen(true);
        };

        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [showDrawer, setOpen]);

    // ✅ Auto-open group collapse if current route is inside it
    useEffect(() => {
        const reports = routes.find(
            (r) => r.type === "group" && r.key === "reports",
        );
        const help = routes.find((r) => r.type === "group" && r.key === "help");
        const settings = routes.find(
            (r) => r.type === "group" && r.key === "settings",
        );
        const wallet = routes.find(
            (r) => r.type === "group" && r.key === "wallet",
        );

        if (reports && isPathIn(reports, pathname) && !reportsCollapse)
            setReportsCollapse(true);
        if (help && isPathIn(help, pathname) && !helpCollapse)
            setHelpCollapse(true);
        if (settings && isPathIn(settings, pathname) && !settingsCollapse)
            setSettingsCollapse(true);
        if (wallet && isPathIn(wallet, pathname) && !walletCollapse)
            setWalletCollapse(true);
    }, [pathname]);

    return (
        <Drawer variant="permanent" anchor="left" open={open}>
            <Toolbar />
            <Divider />

            <List>
                {routes.map((route, idx) => {
                    if (route.type === "item") {
                        const active = isActiveRoute(route, pathname);

                        return (
                            <DrawerItem
                                key={`${route.text}-${idx}`}
                                text={route.text}
                                open={open}
                                Icon={route.Icon}
                                linkTo={route.linkTo}
                                active={active}
                                setItemOnHover={setItemOnHover}
                                itemOnHover={itemOnHover}
                            />
                        );
                    }

                    if (route.type === "group") {
                        const groupActive = isPathIn(route, pathname);

                        return (
                            <Box key={route.key}>
                                <Tooltip title={route.title}>
                                    <ListItemButton
                                        onClick={() =>
                                            route.setCollapse(
                                                !route.collapseState,
                                            )
                                        }
                                        sx={{
                                            borderBottom:
                                                "1px solid rgba(0, 0, 0, 0.12)",
                                            ...(groupActive && {
                                                bgcolor:
                                                    "rgba(211, 47, 47, 0.08)",
                                                "& .MuiListItemText-primary": {
                                                    color: "#d32f2f",
                                                    fontWeight: 600,
                                                },
                                                "& .MuiListItemIcon-root": {
                                                    color: "#d32f2f",
                                                },
                                            }),
                                        }}
                                    >
                                        <ListItemIcon>
                                            <route.Icon />
                                        </ListItemIcon>
                                        <ListItemText primary={route.title} />
                                        {route.collapseState ? (
                                            <ArrowDropUpOutlinedIcon />
                                        ) : (
                                            <ArrowDropDownOutlinedIcon />
                                        )}
                                    </ListItemButton>
                                </Tooltip>

                                <Collapse
                                    in={route.collapseState}
                                    timeout="auto"
                                    unmountOnExit
                                >
                                    <CollapibleContent>
                                        {route.children.map((child, cidx) => {
                                            if (child.type === "external") {
                                                return (
                                                    <DrawerItemExternal
                                                        key={`${child.text}-${cidx}`}
                                                        text={child.text}
                                                        open={open}
                                                        Icon={child.Icon}
                                                        linkTo={child.linkTo}
                                                        setItemOnHover={
                                                            setItemOnHover
                                                        }
                                                        itemOnHover={
                                                            itemOnHover
                                                        }
                                                    />
                                                );
                                            }

                                            const active = isActiveRoute(
                                                child,
                                                pathname,
                                            );

                                            return (
                                                <DrawerItem
                                                    key={`${child.text}-${cidx}`}
                                                    text={child.text}
                                                    open={open}
                                                    Icon={child.Icon}
                                                    linkTo={child.linkTo}
                                                    active={active}
                                                    setItemOnHover={
                                                        setItemOnHover
                                                    }
                                                    itemOnHover={itemOnHover}
                                                />
                                            );
                                        })}
                                    </CollapibleContent>
                                </Collapse>
                            </Box>
                        );
                    }

                    return null;
                })}
            </List>
        </Drawer>
    );
};

export default AdminDrawer;
