import React,{useState} from 'react'
import {Link, useNavigate} from 'react-router-dom'
import {login as authLogin} from '../store/authSlice'
import {Button, Input, Logo} from './index'
import {useDispatch} from "react-redux"
import authService from '../appwrite/auth'
import {useForm} from "react-hook-form"



function Login() {
  const navigate = useNavigate()//React Router ka hook hai,Page ko programmatically change karta hai
  const dispatch = useDispatch()//Redux ka hook hai,Global state me data store karne ke liye use hota hai
  const {register, handleSubmit } = useForm()//register=>Normal inputs connect karne ke liye,handleSubmit=>validation karega + data collect karta hai
  const [error, setError] = useState("")//backend error ko store karne ke liye

  const login = async(data) => {//data me form ka email + password aata hai automatically register ke help se
    setError("")//error ko empty out kr rhe h
    try {
      const session = await authService.login(data)//backend ko email/password bheja ja raha hai, agar correct hua to session milta hai
      if(session){
        const userData = await authService.getCurrentUser()//backend se logged-in user ka data le raha hai
        if(userData) dispatch(authLogin(userData));//user ko global state me save kar diya
        navigate("/")//home page pe bhej diya
      }
    } catch (error) {
      setError(error.message)//agar login fail hua to error show hoga
    }
  }
  
  return (
    <div className='flex items-center justify-center w-full'>
      <div className ={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}>
         <div className='mb-2 flex justify-center '>
          <span className='inline-block w-full max-w-[100px]'>
            <Logo width="100%"/>
          </span>
                    
         </div>
         <h2 className ="text-center text-2xl font-bold leading-tight">Sign in to your account</h2>
         <p className ="mt-2 text-center text-base text-black/60">
                  Don&apos;t have any account?&nbsp;
                  <Link
                  to="/signup"
                  className="font-medium text-primary transition-all duration-200 hover:underline"
                  >
                    Sign Up
                  </Link>
          </p>  
          {error && <p className="text-red-600 mt-8 text-center">{error}</p>} 
          <form onSubmit={handleSubmit(login)} className ="mt-8">
            <div className ="space-y-5">
              <Input
              label="Email: "
              placeholder="Enter your email"
              type="email"
              {...register("email", {//Matlab: "is input ko form ka part bana do" & "email" is key
                required: true,//email required hai
                validate: {
                  matchPatern: (value) => /^([\w\.\-_]+)?\w+@[\w-_]+(\.\w+){1,}$/.test(value) || "Email address must be a valid address",
                }//iska meaning: email valid format me hona chahiye,agar match nahi hua → error show
              })}
              />
              <input
              label ="Password: "
              placeholder="Enter your Password"
              type="password"
              {...register("password", {
                 required: true, //password required hai

              })}
              />
              <Button
              type="submit"
              className="w-full"
              >Sign in</Button>
            </div>
            </form>      
      </div>
    </div>
  )
}

export default Login

//FULL FLOW
// User fills form by typing email/password
//         ↓
// register tracks values then you type submit btn
//         |
// handleSubmit() then Regex checks email format
//         ↓
// login(data)
//         ↓
// authService.login()
//         ↓
// session milta hai
//         ↓
// getCurrentUser()
//         ↓
// Redux store update
//         ↓
// navigate("/")
