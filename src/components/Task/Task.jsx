import './Task.css'
function Task(){
    let student={
        name:"Anil",
        Age:23,
        Course:"Java full stack",
        College:"KU"
    };
    return(
        <div className='card'>
            <h1>Student Info</h1><br />
            <img src="/anil.jpeg" alt="" />
            <h2 className='name'>Name: {student.name}</h2><br />
            <h2>Age: {student.Age}</h2><br />
            <h2>Course: {student.Course}</h2><br />
            <h2>College:{student.College}</h2><br />

        </div>
    );
}
export default Task;