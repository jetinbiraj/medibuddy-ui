import React from 'react';
import {NavLink} from 'react-router-dom';
import {Typography, Link, Box, Stack} from "@mui/material";

export default function Footer(props) {

    return (

        <Box
            component="footer"
            sx={{
                py: 3,
                mt: "auto",
                bgcolor: "primary.main",
                borderColor: "divider",
            }}
        >

            <Stack spacing={1} alignItems="center">
                <Stack direction="row" spacing={3}>
                    <Link
                        component={NavLink}
                        to="/about"
                        underline="none"
                        color="white"
                    >
                        About
                    </Link>

                    <Link
                        component={NavLink}
                        to="/contact"
                        underline="none"
                        color="white"
                    >
                        Contact
                    </Link>
                </Stack>

                <Typography variant="body2" color="white">
                    © {new Date().getFullYear()} MediBuddy. All rights reserved.
                </Typography>
            </Stack>
        </Box>
    );
}