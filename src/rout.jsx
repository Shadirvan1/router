import React from "react";
import {Routes,Route,Navigate} from 'react-router-dom';
import Register from './register';
import Home from './home';
import LoginPage from './login';

export default function Rou (){

   

return(
    <Routes>
<Route path="/" element={<Navigate to='/register' />} />
<Route path="/register" element={<Register />}/>
<Route path="/login" element={<LoginPage />}/>
<Route path="/home" element={<Home />}/>



    </Routes>
    
)
}