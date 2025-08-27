import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import EmployeeService from '../service/EmployeeService'

const EmployeeList = () => {
    const[loading,setLoding]=useState();
    const[Employees,setEmoloyees]=useState(true);
    useEffect(()=>{
        const fetchData=async()=>{
            setLoding(true);
            try{
                const response =await EmployeeService.getEmployee();
                setEmoloyees(response.data);
            } catch (error){
                console.log(error);
            }
            setLoding(false);
        }
        fetchData();
    },[]);

    const navigate=useNavigate();
    
  return (
    <>
    <div className='container  m-5'>
        <button className='btn btn-primary  mb-3' onClick={()=>navigate('/addEmployee')}>Add AddEmployee</button>
        <table className='table table-bordered text-center'>
            <thead className='table-dark'>


            <tr>
                <th>Content</th>
                <th>Title</th>
                <th>Action</th>
            </tr>
            </thead>
            <tbody>

            <tr>
                <td>Bob the fob</td>
                <td>A greate boot on the life on A leazy persone</td>
                <td>
                   <button type="button" class="btn btn-success">Edit Emp</button> <button className='btn btn-danger'>Delete</button>
                </td>
            </tr>
            </tbody>

        </table>
    </div>
    </>
  )
}

export default EmployeeList
