 import React, { useState, useEffect } from 'react'
 import { useDispatch } from 'react-redux'
 import './App.css'
 import authService from "./appwrite/auth"
 import {login, logout} from "./store/authSlice"

//  import {Footer, Header} from './components'

 import Header from './components/Header/Header.jsx'
 import Footer from './components/Footer/Footer.jsx'
 import {Outlet} from 'react-router-dom'

function App() {
 //console.log(process.env.REACT_APP_APPWRITE_URL) //error is process is not defined,b/c env file is defined in process
 //console.log(import.meta.env.VITE_APPWRITE_URL); //test environment print 2 times
  
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(()=> {
    authService.getCurrentUser()
    .then((userData) => {

      if (userData) {
        dispatch(login({userData}))
      } else {
        dispatch(logout())
      }
  
    })
    .finally(() => setLoading(false))

  }, [])

  return !loading ? (
    <div className='min-h-screen flex flex-wrap justify-center content-between bg-gray-500'>
      <div className=''>
        <Header />
         <main>
           TODO:  <Outlet />
         </main>
        <Footer/>
      </div>
    </div>
  ) : null

}
export default App
 
