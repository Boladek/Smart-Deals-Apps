import { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import ArrowDropDownOutlinedIcon from "@mui/icons-material/ArrowDropDownOutlined";
import logo from "../../assets/logos/SD-FULL-LOGO-RED.png";
import MenuIcon from "@mui/icons-material/Menu";
import AccountCircle from "@mui/icons-material/AccountCircle";

const appBarStyles = {
    backgroundColor: "#fff",
    color: "#594e4e",
    zIndex: 1201,
};

export default function ElevateAppBar({ showNav = false, toggleDrawer }) {
    const { user, region, isAuthenticated } = useSelector(
        (state) => state.auth,
    );
    const location = useLocation();
    const [desktopCountryAnchorEl, setDesktopCountryAnchorEl] = useState(null);
    const isDesktopCountryOpen = Boolean(desktopCountryAnchorEl);

    const mobileMenuId = "primary-search-account-menu-mobile";

    const toggleFlag = window.location.pathname === "/partner-admin/login";

    return (
        <Box sx={{ flexGrow: 1 }}>
            <AppBar sx={appBarStyles} elevation={0}>
                <Toolbar>
                    <IconButton
                        size="large"
                        edge="start"
                        color="inherit"
                        aria-label="open drawer"
                        sx={{ mr: 2 }}
                        component={Link}
                        to="/dashboard"
                        disableRipple
                    >
                        <Box className="">
                            <img
                                src={logo}
                                height="12"
                                width="auto"
                                alt="Smart Deals Logo"
                                className="h-12"
                            />
                        </Box>
                    </IconButton>
                    {isAuthenticated && (
                        <IconButton
                            onClick={() => toggleDrawer((prev) => !prev)}
                            sx={{
                                color: "#000",
                                display: {
                                    xs: "none",
                                    md: "block",
                                },
                            }}
                        >
                            <MenuIcon />
                        </IconButton>
                    )}
                    {location.pathname === "/support-chat" && (
                        <Button
                            variant="text"
                            component={Link}
                            to="/dashboard"
                            sx={{
                                textTransform: "none",
                                color: "text.primary",
                            }}
                        >
                            Goto Dashboard
                        </Button>
                    )}
                    <Box sx={{ flexGrow: 1 }} />
                    {isAuthenticated && (
                        <Box
                            sx={{
                                display: { xs: "none", md: "flex" },
                                mr: "1rem",
                                alignItems: "center",
                            }}
                        >
                            <Box
                                sx={{
                                    height: "2.25rem",
                                    width: "2.25rem",
                                    backgroundColor:
                                        user?.profile_color || "#594E4E",
                                    borderRadius: "50%",
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    mr: "0.5rem",
                                }}
                            >
                                <AccountCircle
                                    sx={{ fontSize: "2.25rem", color: "#fff" }}
                                />
                            </Box>

                            <Typography
                                variant="body2"
                                sx={{
                                    fontWeight: 500,
                                    mr: "0.5rem",
                                }}
                                // onClick={handleProfileMenuOpen}
                            >
                                {user?.username}
                            </Typography>

                        </Box>
                    )}
                    <Box
                        sx={{
                            display: {
                                xs:
                                    location.pathname === "/support-chat"
                                        ? "none"
                                        : "flex",
                                md: "none",
                            },
                        }}
                    >
                        <IconButton
                            size="large"
                            aria-label="show more"
                            aria-controls={mobileMenuId}
                            aria-haspopup="true"
                            // onClick={handleMobileMenuOpen}
                            color="inherit"
                        >
                            <MenuIcon />
                        </IconButton>
                    </Box>

                    <Box
                        sx={{
                            height: "2.3rem",
                            width: "2.3rem",
                            display: { xs: "none", md: "flex" },
                            cursor:
                                window.location.pathname ===
                                "/partner-admin/login"
                                    ? "pointer"
                                    : "auto",
                        }}
                        id="country-selector"
                        aria-controls={
                            isDesktopCountryOpen
                                ? "desktop-country-menu"
                                : undefined
                        }
                        aria-haspopup="true"
                        aria-expanded={
                            isDesktopCountryOpen ? "true" : undefined
                        }
                        onClick={(event) => {
                            if (toggleFlag) {
                                setDesktopCountryAnchorEl(event.currentTarget);
                            }
                        }}
                    >
                        <img
                            src={region?.region_logo}
                            alt="country flag"
                            height="100%"
                            width="100%"
                            style={{
                                objectFit: "cover",
                                borderRadius: "50%",
                            }}
                        />
                    </Box>
                </Toolbar>
            </AppBar>
        </Box>
    );
}
