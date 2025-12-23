import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Header from "./components/Header";
import Footer from "./components/Footer";
import LandingPage from "./components/LandingPage";
import {createTheme, ThemeProvider} from "@mui/material/styles";

import {BrowserRouter, Routes, Route} from 'react-router-dom';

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
                </Routes>

                <Footer/>
            </BrowserRouter>
        </ThemeProvider>
    );
}

export default App;
