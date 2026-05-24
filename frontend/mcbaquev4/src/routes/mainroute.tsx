import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Portfolio } from "../pages/portfolio";

export const Mainroute = () => {


    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/portfolio" />} />
                <Route path="/portfolio" element={<Portfolio />} />
            </Routes>
        </BrowserRouter>
    )
}