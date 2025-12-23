import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
// import Header from "./components/Header";
import LandingPage from "./components/LandingPage";

import {BrowserRouter, Routes, Route, Link} from 'react-router-dom';

function App() {
    return (
        <BrowserRouter>
            {/*<Header title="Medibuddy"/>*/}

            <Routes>
                <Route path="/" element={<LandingPage/>}/>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
