import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
import Students from './components/Students';



function App() {
  const[ students, setStudents ] = useState([
    {  name: 'Alice', age: 20 ,  img :"https://i.pinimg.com/736x/1c/09/47/1c09471670554d3f900c93f457c756e2.jpg"},
    {  name: 'jenny', age: 22 , img:"https://i.pinimg.com/736x/e0/56/ae/e056ae019a60901b55e4b48295023fc8.jpg"},
    {  name: 'Charlie', age: 23 , img:"https://i.pinimg.com/1200x/ab/bf/ac/abbfac1f919e9f00497f45b05f56d7e3.jpg"}
  ]);
const [show, setshow] = useState(false);
return (

  <div>

  <button className='show' onClick={()=> setshow(!show)}> show students</button>
  <Students students={students} show={show}/>
  </div>
) 
}
export default App;
