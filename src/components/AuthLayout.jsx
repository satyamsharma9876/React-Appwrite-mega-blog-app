// it is the mechanism to how to protect the pages
//Ye file route protection / auth guard ke liye hai.
//Matlab: user login hai ya nahi, us basis par page access control karta hai.
//Without it:Unauthorized users private pages dekh sakte

import React, {useEffect, useState} from 'react'
import {useSelector} from 'react-redux'
import { useNavigate } from 'react-router-dom'

export default function Protected({children, authentication = true}) {

    const navigate = useNavigate()
    const [loader, setLoader] = useState(true)//purpose=> Jab tak auth check ho raha : Loadng...
    const authStatus = useSelector(state => state.auth.status)
    
    useEffect(() => {
        //TODO: make it more easy to understand or authentication = true ye lo hi mtt user se

        // if(authStatus === true){
        //     navigate("/")
        // } else if (authStatus === false){
        //     navigate("/login")
        // }

        if(authentication && authStatus !== authentication){
            navigate("/login")
        }else if(!authentication && authStatus !== authentication){//page is public but user already logged in
            navigate("/")
        }
        setLoader(false)
    } , [authStatus, navigate, authentication])


  return loader ? <h1>Loading...</h1> : <>{children}</>
}

//Full Flow

// User opens route
//       ↓
// Protected component runs
//       ↓
// Redux auth status checked
//       ↓
// Allowed? ---- YES → show page
//       ↓
// NO → redirect