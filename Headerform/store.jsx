import React from "react";
import { Link, Routes,Route } from "react-router-dom";
import BuyNow from "./BuyNow";

function store(){
    return(
        <>
        <p>This is store page</p>
        <nav>
            <Link to="BuyNow"><li>Buy Now</li></Link>
        </nav>
        <Routes>
        <Route path='BuyNow' element={<BuyNow/>}/>
        </Routes>
        </>
    );

}

export default store;