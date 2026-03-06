import './App.css'

import {BrowserRouter, Route, Routes} from "react-router-dom"

import {useMemo, useState} from "react";
import {createTheme, CssBaseline, ThemeProvider} from "@mui/material";
import Header from "./components/Header.tsx";
import LandingPage from "./components/LandingPage.tsx";

export default function App() {

    const [mode, setMode] = useState<"light" | "dark">("light");

    const theme = useMemo(() =>
        createTheme({
            palette: {
                mode,
            },
        }), [mode]
    );

    const toggleTheme = () => {
        setMode((prev) => prev === "dark" ? "light" : "dark")
    }

    return (
        <BrowserRouter>
            <ThemeProvider theme={theme}>
                <CssBaseline/>
                <Header mode={mode} onToggleTheme={toggleTheme}/>

                {/*<PublicRoutes/>*/}

                <Routes>
                    <Route path="/" element={<LandingPage/>}/>
                </Routes>

            </ThemeProvider>
        </BrowserRouter>
    )
}
