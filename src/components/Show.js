import React,{useState} from "react";
import ReactDOM from "react-dom/client"





function Show(){
 let [count,setCount]=useState(0);
 function increment(){

 setCount(count=>count+1);
}

function decrement(){

 setCount(count=>count-1);
}

 return(
  <>
   <div className="Box">
    <h1 className="h1"> counter value is: {count} </h1>
    <button className="but" onClick={increment}>Increment</button>
    <button className="but" onClick={decrement}>Decrement</button>
   </div></>
  

 )





}
export default Show;