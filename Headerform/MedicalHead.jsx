import './Header.css';
import React from "react";
import { Routes, Route, useNavigate, Link } from "react-router-dom";
import Doctor from "./Doctors";
import Patients from "./Patients";
import Medicine from './Medicine';


const Head = () => {
    const navigate = useNavigate();

    return (
        <>
            <nav className="Header">
                <ul className="ulHeader">
                    <li>
                        <img
                            src="https://cdn-icons-png.flaticon.com/512/2966/2966481.png"
                            width={30}
                            height={30}
                            alt="Medical Logo"
                        />
                    </li>
                    <li><Link to="/home">Home</Link></li>
                    <li><Link to="/doctor">Doctor</Link></li>
                    <li><Link to="/patients">Patients</Link></li>
                    {/* <li><Link to="/services">Services</Link></li>
                    <li><Link to="/pharmacy">Pharmacy</Link></li> */}
                    <li><Link to="/Medicine">Medicine</Link></li>
                </ul>
            </nav>

                <Routes>
                    {/* <Route path="/home" element={<Home />} /> */}
                    <Route path="/doctor" element={<Doctor />} />
                    <Route path="/patients" element={<Patients />} />
                    <Route path="/medicine" element={<Medicine />} />
                    {/* <Route path="/pharmacy" element={<Pharmacy />} />
                    <Route path="/contact" element={<Contact />} /> */}
                </Routes>

            {/* Default render */}
            <Doctor />

            <button onClick={() => navigate("/home")}>Go to Home</button>
        </>
    );
};

export default Head;
