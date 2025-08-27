 
import { BrowserRouter, Route,Routes } from 'react-router-dom'
import './App.css'
 
import Nav from './components/Nav'
import Home from './pages/Home'
import EmployeeList from './components/EmployeeList'
import AddEmployee from './components/AddEmployee'
import UpdateEmployee from './components/UpdateEmployee'
import List from './components/List'




function App () {
  

  return (
    <>
     <BrowserRouter>
     <Nav/>
     <Routes>
      <Route index element={<List/>} />
      <Route path='/' element={<List/>}/>
      <Route path='/addEmployee' element={<AddEmployee/>}/>
      <Route path='/editEmployee' element={<UpdateEmployee/>}/>
     </Routes>
     
     </BrowserRouter>

       
    </>
  )
}

export default App
