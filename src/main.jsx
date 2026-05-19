 import React from 'react'
 import { StrictMode } from 'react'
 import { createRoot } from 'react-dom/client'
 import './index.css'
 import App from './App.jsx'
 import {Provider} from 'react-redux'
 import store from './store/store.js'
 import { AuthLayout, Login } from './components/index.js'
 import {RouterProvider, createBrowserRouter} from 'react-router-dom'

 import AddPost from "./pages/AddPost"
 import Signup from './pages/Signup'
 import EditPost from "./pages/EditPost"
 import Post from "./pages/Post"
 import AllPosts from "./pages/AllPosts"
 import Home from './pages/Home.jsx'

 const router = createBrowserRouter([//React Router ka main route configuration, purpose=>App ke saare pages define karna
  {
    path: '/',
    element: <App/>,//means Base layout = App component
    children: [
        {
            path: "/",
            element: <Home />,
        },
        {
            path: "/login",
            element: (
                <AuthLayout authentication={false}>
                    <Login />
                </AuthLayout>
            ),
        },
        {
            path: "/signup",
            element: (
                <AuthLayout authentication={false}>
                    <Signup />
                </AuthLayout>
            ),
        },
        {
            path: "/all-posts",
            element: (
                <AuthLayout authentication>
                    {" "}
                    <AllPosts />
                </AuthLayout>
            ),
        },
        {
            path: "/add-post",
            element: (
                <AuthLayout authentication>
                    {" "}
                    <AddPost />
                </AuthLayout>
            ),
        },
        {
            path: "/edit-post/:slug",
            element: (
                <AuthLayout authentication>
                    {" "}
                    <EditPost />
                </AuthLayout>
            ),
        },
        {
            path: "/post/:slug",
            element:  <Post />,
        },
    ],
  },
 ])
 createRoot(document.getElementById('root')).render(
  <StrictMode>{/*Development warnings, also helps detect isues, unsafe code*/}
  <Provider store ={store}>{/*Entire app ko Redux store access*/}
    <RouterProvider router={router}/>{/*Router system activate*/}
  </Provider>
 </StrictMode>,
)
