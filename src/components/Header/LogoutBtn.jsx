import React from 'react'

import  {useDispatch} from 'react-redux'

import authService from '../../appwrite/auth'
import { logout } from '../../store/authSlice'


function LogoutBtn() {
  const dispatch = useDispatch()
  const logoutHandler = () => {
    authService.logout().then( () => {//.then is used b/c most of things in appwrite r promises
    dispatch(logout())// dispatch of logout is done so that store k undar imp info h vo updated rahe & here status = false,userData = null
    })
  }

  return (
   <button
   className='inline-block px-6 py-2 duration-200 hover:bg-blue-100 rounded-full'
   onClick={logoutHandler}
   >Logout</button>
  )
}

export default LogoutBtn


// maine chatgpt se pucha ki logout phele appwrite/auth.jsx me  define hua then
// store/authSlice.jsx me bhi logout hua the ab ya logout.jsx me but kyu

//Logout process ke 3 parts:
//1. Appwrite Auth Service (auth.js) kaam=>Actual backend/session logout means Server se user session delete
//2. Redux Slice (authSlice.js) kaam=>Frontend state update by dispatch(logout()), User logged in? false & User data? null
//3. LogoutBtn Component Kaam=> User interaction.

// why seperate :
//auth.js :Only authentication logic
//authSlice.js: Only state management
//LogoutBtn.jsx: Only UI interaction
