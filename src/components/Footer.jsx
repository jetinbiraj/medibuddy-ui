import React from 'react';
import {NavLink} from 'react-router-dom';
import {Typography, Link, AppBar, Stack, Container} from "@mui/material";

export default function Footer(props) {

    return (

        <AppBar
            position="fixed"
            sx={{
                top: "auto",
                bottom: 0,
            }}
        >
            <Container
                sx={{
                    height: 50,
                    display: "flex",
                    flexGrow: 1,
                    justifyContent: "center",
                    alignItems: "center"
                }}
            >
                <Typography
                    variant="body2"
                    color="white"
                    align="center"
                >
                    © {new Date().getFullYear()} MediBuddy. All rights reserved.
                </Typography>
            </Container>
        </AppBar>
    );
}