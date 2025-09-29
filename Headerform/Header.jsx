import './Header.css';
import React from "react";
import { Routes, Route, useNavigate, Link } from "react-router-dom";
import Store from "../../store";
import User from "../../User";
import { Suspense,lazy } from 'react';

const Home=lazy(()=>import("../../LazyLoad/Home"))
const About=lazy(()=>import("../../LazyLoad/About"))
const Contact=lazy(()=>import("../../LazyLoad/Contact"))

const Head = () => {
    const navigate = useNavigate();

    return (
        <>
            <nav className="Header">
                <ul className="ulHeader">
                    <li>
                        <img src="https://1000logos.net/wp-content/uploads/2016/10/Apple-Logo.png" width={30} height={20} />
                    </li>
                    <li><Link to="/store">Store</Link></li>
                   <Link to="user/102"> <li>iPad</li></Link>
                   <Link to="user/103"> <li>Watch</li></Link>
                    <li>iPhone</li>
                    <li>Vision</li>
                    <li>AirPods</li>
                    <li>TV & Home</li>
                    <li>Entertainment</li>
                    <li>Accessories</li>
                    <li>Support</li>
                </ul>
            </nav>

            <Routes>
                <Route path="/store/*" element={<Store />} />
                <Route path="/user/:id" element={<User />} />
            </Routes>
            <Store/>

            <button onClick={() => navigate("/store")}>Navigate</button>
        </>
    );
};

export default Head;