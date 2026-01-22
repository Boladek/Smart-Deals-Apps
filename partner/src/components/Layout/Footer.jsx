import { useState } from "react";
import styled from "styled-components";

import { Box, Link as MuiLink, Typography } from "../common/muiComponents";

import TermsModal from "../common/TermsModal";
import logo from "../../assets/logos/sd-logo.svg";
import config from "../../config";

import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const { hoempageUrl } = config().secrets;

const textStyle = {
    fontFamily: "Roboto",
    fontSize: "0.6875rem",
    fontWeight: "500",
    lineHeight: "142.188%",
    color: "#fff",
};

const MainFooter = () => {
    const [openTermsModal, setOpenTermsModal] = useState(false);
    const [openPrivacyPolicyModal, setOpenPrivacyPolicayModal] =
        useState(false);

    return (
        <Container>
            <MainDetails>
                <MainDetailsTop>
                    <Box
                        sx={{
                            height: "3rem",
                            width: "3rem",
                            display: {
                                xs: "none",
                                sm: "block",
                            },
                        }}
                    >
                        <img
                            src={logo}
                            alt="smart deals logo"
                            height="100%"
                            width="100%"
                        />
                    </Box>

                    {/* SOCIAL ICONS */}
                    <SocialsIconsContainer className="flex items-center gap-4">
                        <MuiLink
                            href="https://www.instagram.com/smartdealshub/"
                            target="_blank"
                            rel="noreferrer"
                            className="transition-transform hover:scale-110"
                        >
                            <FaInstagram size={26} className="text-white" />
                        </MuiLink>

                        <MuiLink
                            href="https://www.facebook.com/smartdealsdiscountclub"
                            target="_blank"
                            rel="noreferrer"
                            className="transition-transform hover:scale-110"
                        >
                            <FaFacebookF size={24} className="text-white" />
                        </MuiLink>

                        <MuiLink
                            href="https://twitter.com/smartdealshub"
                            target="_blank"
                            rel="noreferrer"
                            className="transition-transform hover:scale-110"
                        >
                            <FaTwitter size={26} className="text-white" />
                        </MuiLink>

                        <MuiLink
                            href="https://www.youtube.com/@smartdealshub"
                            target="_blank"
                            rel="noreferrer"
                            className="transition-transform hover:scale-110"
                        >
                            <FaYoutube size={28} className="text-white" />
                        </MuiLink>

                        <MuiLink
                            href={`${hoempageUrl}/contact-us`}
                            target="_blank"
                            className="transition-transform hover:scale-110"
                        >
                            <MdEmail size={28} className="text-white" />
                        </MuiLink>
                    </SocialsIconsContainer>
                </MainDetailsTop>

                <MainDetailsBottom>
                    <Typography
                        variant="subtitle1"
                        component="p"
                        sx={textStyle}
                    >
                        &copy; 2023 SmartDeals. All rights reserved
                    </Typography>

                    <MainDetailsBottomRight>
                        <Typography
                            variant="subtitle1"
                            onClick={() => setOpenPrivacyPolicayModal(true)}
                            sx={{ ...textStyle, cursor: "pointer" }}
                            className="hover:underline"
                        >
                            Privacy policy
                        </Typography>

                        <Typography
                            variant="subtitle1"
                            onClick={() => setOpenTermsModal(true)}
                            sx={{ ...textStyle, cursor: "pointer" }}
                            className="hover:underline"
                        >
                            Terms of use
                        </Typography>
                    </MainDetailsBottomRight>
                </MainDetailsBottom>
            </MainDetails>

            <TermsModal
                open={openTermsModal}
                handleClose={() => setOpenTermsModal(false)}
                externalSiteUrl="https://docs.smartdeals.com.ng/terms"
            />

            <TermsModal
                open={openPrivacyPolicyModal}
                handleClose={() => setOpenPrivacyPolicayModal(false)}
                externalSiteUrl="https://docs.smartdeals.com.ng/privacy"
            />
        </Container>
    );
};

export default MainFooter;

const Container = styled.div`
    display: flex;
    justify-content: center;
    background-color: #fce9e9;
    position: sticky;
    top: 100vh;
`;

const MainDetails = styled.div`
    background-color: #0c0c0c;
    width: 100vw;
    padding: 2rem;
`;

const MainDetailsTop = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    border-bottom: 1px solid #ffffff;
    padding: 0 2rem 1rem 2rem;
`;

const MainDetailsBottom = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 0.75rem;

    @media (max-width: 594px) {
        flex-direction: column;
        gap: 0.5rem;
    }
`;

const MainDetailsBottomRight = styled.div`
    display: flex;
    align-items: center;
    gap: 1rem;
`;

const SocialsIconsContainer = styled.div`
    display: flex;
    align-items: center;
    gap: 1rem;

    @media (max-width: 594px) {
        width: 100%;
        justify-content: space-evenly;
    }
`;
