import React,{useState} from "react";
import ReactDom from "react-dom/client"
import Show from "./src/components/Show"


function App(){
 

 return(
  <>
  <Show/>
  <Show/>

  </>

 )
}
const root=ReactDom.createRoot(document.getElementById('root'))
root.render(<App/>)
