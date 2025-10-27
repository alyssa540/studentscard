import React from 'react';
import StudentCard from './StudentCard';

const Students = ({students,show}) => {
    return (
        <>
        {show? 
        <div className='content'>
        {students.map((el)=><StudentCard el={el} />)}
        </div>:null}
     
     </>
    );
}

export default Students;
