function Work(props){
    return(
        <table border={1} cellPadding={5}>
                     <thead>
                <tr>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Class</th>
                    <th>Address</th> 
                </tr>
            </thead>
            <tbody>
                {
                    props.value.map((x)=>
                     <tr key={x.id}>
                <td>name{x.name}</td>
                <td>{x.Age}</td>
                <td>{x.class}</td>
                <td>{x.address}</td>
                
               </tr>)
                }
            </tbody>
        </table>
    )
}
export default Work;