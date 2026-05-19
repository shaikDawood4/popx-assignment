
import {BrowserRouter, Route, Routes } from "react-router-dom";
import Welcome from "./pages/Welcome.jsx";
import Login from "./pages/Login.jsx"
import Register from "./pages/Register.jsx";
import Profile from "./pages/Profile.jsx";

function App(){
  return(
 <BrowserRouter>
 <Routes>
  <Route path="/" element={<Welcome/>} />
  <Route path="/login" element={<Login/>} />
  <Route path="/register" element={<Register/>} />
  <Route path="/profile" element={<Profile/>} />
  
 </Routes>
 </BrowserRouter>
  )
}

export default App;