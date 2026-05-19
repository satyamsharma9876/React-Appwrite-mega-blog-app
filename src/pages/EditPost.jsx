import React, { useState, useEffect } from "react";
import {Container, PostForm} from '../components'
import { useNavigate, useParams} from 'react-router-dom'
import AppwriteService from '../appwrite/config'

function EditPost() {
    const [post, setPosts] = useState(null)
    const {slug} = useParams()//URL se dynamic data nikalne ka hook, why used=>to knw Kaunsa post edit karna hai identify karne ke liye
    //eg=>user agar is url pr h /post/react-guide to slug="react-guide"
    const navigate = useNavigate()//jb user post pr click krega edit krne k liye to use link pr chala jayega or then slug me us url ka dynamic val hm le lenge 

    useEffect(() => {
        if(slug){
            AppwriteService.getPost(slug).then((post) => {
                if(post) {
                    setPosts(post)
                }
            })
        }else {
            navigate('/')
        }
    },[slug, navigate]) //yha slug blue color me kyu show ho rha h 

  return post ? (
    <div className ='py-8'>
        <Container>
            <PostForm post={post}/>
        </Container>
    </div>
  ): null
}

export default EditPost

