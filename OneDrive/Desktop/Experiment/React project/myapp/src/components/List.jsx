import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import EmployeeService from '../service/EmployeeService';

const List = () => {
  const[loading, setLoading] = useState(true);
  const[employees, setEmployees] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await EmployeeService.getEmployee().then((res)=>{
            setEmployees(res.data);
            console.log(res);
        })
       }
       catch (error) {
        console.log(error);
      }
      setLoading(false);
    };
    fetchData();
  }, []);
  console.log(employees)

  const deleteEmployee = (e, id) => {
    e.preventDefault();
    EmployeeService.deleteEmployee(id)
    .then(() => {
      if (employees) {
        setEmployees((prevElement) => {
          return prevElement.filter((employee) => employee.id !== id);
        })
      }
    })
  }

  const editEmployeee = (e, id) => {
    e.preventDefault();
    navigate(`/editEmployee/${id}`)
  }

  const navigate = useNavigate();
  return (
    <>
    <div className='container'>
      <div className='m-5'>
        <button className='btn btn-primary mb-3' onClick={() => navigate("/addEmployee")}>Add Employee</button>
        <div className='table-responsive'>
          <table className="table table-bordered table-striped">
            <thead>
              <tr>
                <th>Id</th>
                <th>Title</th>
                <th>Content</th>
                <th>Action</th>
              </tr>
            </thead>
            {!loading && (
              <tbody>  
                {employees.map((employee) => (
                  <tr key={employee.id}>
                    <td>{employee.id}</td>
                    <td>{employee.title}</td>
                    <td>{employee.content}</td>
                    
                    <td>
                      <button className='btn btn-success m-1' onClick={(e) => editEmployeee(e, employee.id)}>Edit</button>
                      <button className='btn btn-danger m-1' onClick={(e) => deleteEmployee(e, employee.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            )}
          </table>
        </div>
      </div>
    </div>
    </>
  )
}

export default List