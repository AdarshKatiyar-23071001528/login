import React, { useContext } from 'react'
import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import AppContext from './Context/AppContext'
import Register from './User/Register';
import Nav from './Navbar/Nav';
import Login from './User/Login';
import Demo from './User/Demo';
import Demo2 from './User/Demo2';


const App = () => {

  const {data} = useContext(AppContext);
  return (
    <div className="main">
    <Router>
      <Nav/>
      <Routes>
        <Route path='/login'element={<Demo/>} />
        <Route path='/register' element={<Demo2/>} />
      </Routes>
  
    </Router>
    </div>
  )
}

export default App
