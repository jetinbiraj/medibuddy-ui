import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import {BrowserRouter, Routes, Route} from 'react-router-dom';
import {createTheme, ThemeProvider} from "@mui/material/styles";

import Header from "./components/Header";
import Footer from "./components/Footer";
import LandingPage from "./components/LandingPage";
import About from "./components/About";
import Contact from "./components/Contact";
import ForgotPassword from "./auth/ForgotPassword";

const theme = createTheme({
    palette: {
        primary: {
            main: "#111111",
        }
    },
})

function App() {
    return (
        <ThemeProvider theme={theme}>
            <BrowserRouter>

                <Header/>

                <Routes>
                    <Route path="/" element={<LandingPage/>}/>
                    <Route path="/about" element={<About/>}/>
                    <Route path="/contact" element={<Contact/>}/>
                    <Route path="/forgot-password" element={<ForgotPassword/>}/>
                </Routes>

                <Footer/>

            </BrowserRouter>
        </ThemeProvider>
    );
}

export default App;
