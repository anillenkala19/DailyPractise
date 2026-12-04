import { useState } from "react"

 function Card(){
  
    const[id,setId]=useState("");
    const[name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[mobile,setMobile]=useState("");
    const[address,setAddress]=useState("");
      const [cards, setCards] = useState([]);

    function data (event){
        event.preventDefault();
        let id = document.getElementById("id").value;
        let name = document.getElementById("name").value;
        let mail = document.getElementById("mail").value;
        let mobile = document.getElementById("mobile").value;
        let address = document.getElementById("address").value;
  setId(id);      
setName(name);
setEmail(mail);
setMobile(mobile);
setAddress(address);

let obj={
    id:id,
    name:name,
    mail:mail,
    mobile:mobile,
    address:address,
}
setCards([...cards,obj]);
setId("");
setName("");
setEmail("");
setMobile("");
setAddress("");

    }
    return(
        <>
      
        <div className="form">
            <form onSubmit={data} action="">
                <label htmlFor="id"> ID</label>
                <input type="tel" id="id" /> <br />
                <label htmlFor="name">Name</label>
                <input type="text" name="" id="name" /><br />
                <label htmlFor="mail">Email</label>
                <input type="email" id="mail" /> <br />
                <label htmlFor="mobile">Mobile</label>
                <input type="tel" id="mobile" /><br />
                <label htmlFor="address">Address</label>
                <input type="text" id="address" /><br />
                <button type="submit"> submit</button>
            </form>
        </div>
        <div className="main">
            {cards.map((x,index) =>(
                <div className="sub" key={index}>
                    <p>ID:{x.id}</p>
                    <p>Name:{x.name}</p>
                    <p>Email:{x.mail}</p>
                    <p>Mobile:{x.mobile}</p>
                    <p>Address:{x.address}</p>

                </div>

            ))}
        </div>
         </> 
    )
 }
 export default Card;