import React from 'react';
import {NavLink} from 'react-router-dom';
import {AppBar, Box, Stack, Link} from "@mui/material";

export default function Header(props) {

    // let login = JSON.parse(sessionStorage.getItem("login"));

    return (

        <AppBar
            position="sticky"
            color="primary"
        >
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    flexGrow: 1,
                    px: 10
                }}
            >

                <Stack direction="row" spacing={3}>
                    <NavLink to="/">
                        <Box
                            component="img"
                            src="/medibuddy-logo.png"
                            alt="MediBuddy"
                            sx={{height: 75}}
                        />
                    </NavLink>

                    <Box
                        sx={{
                            flexGrow: 1,
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}
                    >

                        <Stack direction="row" spacing={3}>
                            <Link
                                component={NavLink}
                                to="/about"
                                underline="none"
                                color="white"
                            >
                                About Us
                            </Link>

                            <Link
                                component={NavLink}
                                to="/contact"
                                underline="none"
                                color="white"
                            >
                                Contact Us
                            </Link>
                        </Stack>
                    </Box>
                </Stack>
            </Box>
        </AppBar>
    );
}