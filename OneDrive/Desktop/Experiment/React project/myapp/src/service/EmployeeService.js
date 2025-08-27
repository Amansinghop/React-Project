import axios from "axios";

const EMPLOYEE_S_API_BASE_URL = "http://localhost:9090/backend";

class EmployeeService {
  
  saveEmployee( employee){
    const name="amankumar";
    return axios.post(`${EMPLOYEE_S_API_BASE_URL}/${name}`, employee);

  }
  getEmployee() {
    return axios.get(EMPLOYEE_S_API_BASE_URL); 
  }

  getEmployeeById(id) {
    return axios.get(`${EMPLOYEE_S_API_BASE_URL}/${id}`);
  }

  deleteEmployee(id) {
    const name="amankumar";
    return axios.delete(`${EMPLOYEE_S_API_BASE_URL}/id/${name}/${id}`);
  }

  updateEmployee(employee, id) {
    return axios.put(`${EMPLOYEE_S_API_BASE_URL}/${id}`, employee);
  }
}

export default new EmployeeService();
