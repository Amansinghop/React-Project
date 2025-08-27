import React, { useState } from 'react'
import EmployeeService from '../service/EmployeeService'
import { useNavigate } from 'react-router-dom'

const AddEmployee = () => {
  const [employee, setEmployee] = useState({
    id: "",
    title: "",
    content: "" 
  });

  // ✅ Corrected handleChange
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee({ ...employee, [name]: value });
  };

  const saveEmployee = (e) => {
    e.preventDefault();
    EmployeeService.saveEmployee(employee)
      .then((response) => {
        console.log("Saved ", response);
        navigate("/");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const reset = (e) => {
    e.preventDefault();
    setEmployee({
      id: "",
      title: "",
      content: "" 
    });
  };

  const navigate = useNavigate();

  return (
    <>
      <h1 className='text-center'>Add New Employee</h1>
      <div>
        <input
          type='text'
          name='id'
          value={employee.id}
          onChange={handleChange}
          placeholder='Id'
        />
        <input
          type='text'
          name='title'
          value={employee.title}
          onChange={handleChange}
          placeholder='Title'
        />
        <input
          type='text'
          name='content'
          value={employee.content}
          onChange={handleChange}
          placeholder='Content'
        />
      </div>
      <div>
        <button onClick={saveEmployee} className='btn btn-success'>Save</button>
        <button onClick={reset} className='btn btn-warning'>Clear</button>
        <button onClick={() => navigate("/")} className='btn btn-danger'>Cancel</button>
      </div>
    </>
  );
};

export default AddEmployee;