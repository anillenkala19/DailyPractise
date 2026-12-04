import { useState } from "react";
import "./Show.css"
function Show(){
    let seats=[1,2,3,4,5,6,7,8,9,10,11,12]
    const[selected,setSelected]=useState([]);
    function selectseat(num){
console.log(num);
if(selected.includes(num)){
    console.log("selected")
}else{
    console.log("not selected")
    setSelected([...selected,num])
}
    }

    return(
        <>
        <h2>Book your seats</h2>
        <div className="seats">
            {seats.map((num)=>(
                <div className="seat" key={num} onClick={()=>selectseat(num)}> {num}</div>
            ))}
       
        </div>
        </>
    )
}
export default Show;