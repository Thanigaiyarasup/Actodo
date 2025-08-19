import {Link} from "react-router-dom"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Signup(props)
{
    const navigate = useNavigate()
    const users = props.users
    const setusers = props.setusers

      const [eusername,setEusername] = useState()
        const [epassword,setEpassword] = useState()


         function handleUinput(evt)
    {
        setEusername(evt.target.value)
    }

    function handlePinput(evt)
    {
        setEpassword(evt.target.value)
    }

    function addUser(){
        setusers([...users,{username:eusername,password:epassword}])
        navigate("/")
    }

    return(
        <div className="bg-black p-10">
            <div className="bg-[#EFEFEF] p-11 border rounded-md">
                <h1 className="text-3xl font-medium">Hey Hi</h1>
                <p>Sign up here :)</p>

                <div className="flex flex-col gap-2 my-2">
                    <input placeholder="username" type="text" className="w-52 border-black p-1 bg-transparent border rounded-md" onChange={handleUinput}/>
                </div>

                 <div className="flex flex-col gap-2 my-2">
                    <input placeholder="password" type="text" className="w-52 border-black p-1 bg-transparent border rounded-md" onChange={handlePinput}/>
                </div>

                 <div className="flex flex-col gap-2 my-2">
                    <input placeholder="confirm password" type="text" className="w-52 border-black p-1 bg-transparent border rounded-md"/>
                </div>

                <button className="bg-[#8272DA] w-24 p-1 rounded-md" onClick={addUser}>
                    Sign Up
                </button>


                <p className="mt-2">Already have an account? <Link to={"/"} className="underline">Login</Link></p>

            </div>
        </div>
    )
}

export default Signup