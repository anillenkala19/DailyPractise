import items from "./Souledstore";
import './Souledstore.css'
function Souledstore(){
    return(
        <>
        <h1>Souled store</h1>
        <div className="main">
            
            {items.map((x)=>(
             <div className="info">
                <p>Id:{x.id}</p>
                <p>brand:{x.brand}</p>
                <p>cost:{x.cost}</p>
                <p>color:{x.color}</p>
                <img src={x.Image} alt="" />
             </div>

           ) )}

        </div>
        </>
    )
};
export default Souledstore;