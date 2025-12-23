import React from 'react';
import {NavLink} from 'react-router-dom';
import {AppBar, Toolbar, Box} from "@mui/material";

export default function Header(props) {

    // let login = JSON.parse(sessionStorage.getItem("login"));

    return (

        <AppBar
            position="sticky"
            color="primary"
        >
            <Toolbar >
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        flowGrow: 1,
                    }}
                >
                    <NavLink to="/">
                        <Box
                            component="img"
                            src="/medibuddy-logo.png"
                            alt="MediBuddy"
                            sx={{height: 80}}
                        />
                    </NavLink>
                </Box>
            </Toolbar>
        </AppBar>
    );
}