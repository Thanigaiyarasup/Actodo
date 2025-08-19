
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import Landing from "./Pages/Landing";
import { useState } from "react";

function App()
{

  const [users,setusers] = useState([
        {
            username:"Janani",
            password:"123"
        },
        {
            username:"Muruga",
            password:"6"

        }
    ])


return(
    <BrowserRouter>
    <Routes>
        <Route path="/" element={<Login users={users} setusers={setusers}/>}></Route>
        <Route path="/signup" element={<Signup users={users} setusers={setusers}/>}></Route>
        <Route path="/landing" element={<Landing/>}></Route>
    </Routes>
    </BrowserRouter>
)
     
}

export default App
