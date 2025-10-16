import React from 'react'
import {useState} from 'react';

import Navbar from './Components/Navbar'
import TextForm from './Components/TextForm';
import About from './Components/About';
import Alert from './Components/Alert';
// import TextForm from './Components/TextForm';
import {BrowserRouter, Route, Routes} from "react-router-dom";

const App = () => {
  const [mode, setMode] = useState('light');   // Wheather dark mode is enabled or not
  const [alert, setAlert] = useState(null);   

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setAlert(null);
    }, 2000);
  }

  const toggleMode = () =>{
    if(mode === 'light'){
      setMode('dark')
      document.body.style.backgroundColor = '#042743';
      showAlert("Dark mode has been enabled", "success");
      document.title = 'TextModifier Dark Mode';
      // setInterval(() => {
      //   document.title = 'TextModifier is best........'
      // }, 2000);
      // setInterval(() => {
      //   document.title = 'TextModifier is awsome........'
      // }, 1500);
    }
    else{
      setMode('light')
      document.body.style.backgroundColor = 'white'
      showAlert("Light mode has been enabled", "success");
      document.title = 'TextModifier Light Mode';



    }
  }
  return (
    <BrowserRouter>
    <div>
        <Navbar title="TextModifier" mode={mode} toggleMode={toggleMode} />
        <Alert alert={alert}/>
       
      </div>
  <Routes>
          <Route 
            exact path="/" 
            element={<TextForm showAlert={showAlert} heading="Enter the text here" mode={mode} />} 
          />
          <Route 
            exact path="/about" 
            element={<About />} 
          />
        </Routes>
  </BrowserRouter> 
      
   
  )
}

export default App;
