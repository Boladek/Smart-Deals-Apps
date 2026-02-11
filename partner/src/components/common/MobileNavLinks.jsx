import { useLocation, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { styled } from "@mui/material/styles";
import MenuItem from "@mui/material/MenuItem";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { logout as adminLogout } from "../../slices/authSlice";
import { Collapse } from "@mui/material";
import ArrowDropDownOutlinedIcon from "@mui/icons-material/ArrowDropDownOutlined";
import ArrowDropUpOutlinedIcon from "@mui/icons-material/ArrowDropUpOutlined";
import Tooltip from "@mui/material/Tooltip";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";

import config from "../../config";
import DrawerItem from "../Layout/DrawerItem";
import { useNavRoutes } from "../Layout/Navroutes";

const { docsClient } = config().secrets;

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

const CollapibleContent = styled(Box)({
    marginLeft: ".5rem",
});

const MobileNavLinks = ({
    isAuthenticated,

    handleMobileMenuClose, // add this for closing the mobile menu
}) => {
    const dispatch = useDispatch();
    const location = useLocation();
    const pathname = location.pathname;

    const handleRouteClick = () => {
        handleMobileMenuClose?.(); // Close menu after route selection
    };

    const handleLogout = () => {
        handleMobileMenuClose?.(); // Close menu after logout
        dispatch(adminLogout());
    };

    const { routes } = useNavRoutes(); // Get routes from the custom hook, if needed

    return (
        <Box>
            {isAuthenticated && (
                <div style={{ textAlign: "right" }}>
                    {routes.map((route, idx) => {
                        if (route.type === "item") {
                            const active = isActiveRoute(route, pathname);

                            return (
                                <MenuItem
                                    component={Link}
                                    to={route.linkTo}
                                    key={route.linkTo}
                                    onClick={handleRouteClick}
                                >
                                    <Typography
                                        variant="body2"
                                        sx={{ textTransform: "capitalize" }}
                                    >
                                        {route.text}
                                    </Typography>
                                </MenuItem>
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
                                                    "& .MuiListItemText-primary":
                                                        {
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
                                            <ListItemText
                                                primary={route.title}
                                            />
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
                                            {route.children.map(
                                                (child, cidx) => {
                                                    return (
                                                        <DrawerItem
                                                            key={`${child.text}-${cidx}`}
                                                            text={child.text}
                                                            Icon={child.Icon}
                                                            linkTo={
                                                                child.linkTo
                                                            }
                                                            open={true}
                                                            active={isActiveRoute(
                                                                child,
                                                                pathname,
                                                            )}
                                                        />
                                                    );
                                                },
                                            )}
                                        </CollapibleContent>
                                    </Collapse>
                                </Box>
                            );
                        }
                    })}
                    <MenuItem onClick={handleLogout}>
                        <Typography
                            variant="body2"
                            sx={{ textTransform: "capitalize" }}
                        >
                            Logout
                        </Typography>
                    </MenuItem>
                </div>
            )}
        </Box>
    );
};

export default MobileNavLinks;
