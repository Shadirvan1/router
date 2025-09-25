import React from "react";

export default function Home(){

const name = localStorage.getItem('setname')

return(
    <>
    <span style={{fontSize:"36px",fontWeight:"bold"}}>Hello</span>
    <span style={{color:"red",fontSize:"40px",fontWeight:"bolder"}}> '{name}'</span>
 

    <p>your in home page</p>
        </>
)    
}