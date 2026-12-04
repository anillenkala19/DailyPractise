import employee from "./Table";
function Table(){
    return(
        <>
    <h1>Employee details</h1>
        <table border="1">
            
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Role</th>
                    <th>Image</th>
                </tr>
            </thead>
            <tbody>
                {employee.map((x)=>
               <tr key={x.id}>
                <td>{x.id}</td>
                <td>{x.name}</td>
                <td>{x.role}</td>
                <td><img src={x.image} alt="" height={150} width={150}/></td>
               </tr> )}
            </tbody>
        </table>
        
        </>
    )
}
export default Table;