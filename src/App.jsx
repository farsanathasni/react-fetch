import { useEffect, useState } from "react";


function App() {

 const[data,Setdata]=useState([])
  
 useEffect(()=>{
  fetch("https://fakestoreapi.com/products")
  .then(res=>res.json())
  .then(info=>Setdata(info))
 },[])

 return(
  <ul>
    {data.map((item)=>(
      <p key={item.id}>{item.title}</p>
    ))}
  </ul>
 )

}
export default App;
