import {AppBar, Box, IconButton, Toolbar} from "@mui/material";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

import {NavLink} from "react-router-dom";

type HeaderProps = {
    mode: "light" | "dark";
    onToggleTheme: () => void;
};

export default function Header({mode, onToggleTheme}: Readonly<HeaderProps>) {
    return (
        <AppBar
            position="relative"
            elevation={1}
            color="inherit"
        >
            <Toolbar sx={{display: "flex", justifyContent: "space-between"}}>

                <Box component={NavLink} to="/" sx={{display: "flex", alignItems: "center"}}>
                    <Box
                        component="img"
                        src="/medibuddy-logo.png"
                        alt="Medibuddy"
                        sx={{height: 48}}
                    />
                </Box>

                <IconButton color="inherit" onClick={onToggleTheme}>
                    {mode === "dark" ? <LightModeIcon/> : <DarkModeIcon/>}
                </IconButton>

            </Toolbar>
        </AppBar>
    );
}
