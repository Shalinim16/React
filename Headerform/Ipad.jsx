import React from "react";
import BuyNow from "./BuyNow";
import { Route,Routes,useNavigate,Link } from "react-router-dom";
import store from "./store";
import User from "../../User";

function Ipad(){
    return(
        <>
        <p>This is Ipad page</p>
        <Routes>
                <Route path="/store" element={<store />} />
                <Route path="/user/:id" element={<User />} />
            </Routes>

            <button onClick={() => navigate("/store")}>Navigate</button>
        </>
    );

}

export default Ipad;