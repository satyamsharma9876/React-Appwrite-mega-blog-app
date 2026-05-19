import React,{useState, useEffect} from 'react'
import appwriteService from "../appwrite/config"
import { Container, PostCard} from "../components"

function AllPosts() {
    const [posts, setPosts] = useState([])
    useEffect(() =>{
      appwriteService.getPosts([]).then((posts) => {// it is also called Api call
        
      if(posts){
        setPosts(posts.documents)//Sirf actual post array state me save
      }
    })
    },[])//Component first load pe run hoga

  return (
    <div className='max-w-full py-8'>
      <Container>{/*Reusable layout wrapper*/}
        <div className ="flex flex-wrap">
          {posts.map((post) => (//Har post ke liye UI create karo
           <div key={post.$id} className="p-2 w-1/4">
            <PostCard post={post}/>{/*Current post object child component ko bhejo*/}
           </div>
          ))}
        </div>
      </Container>
    </div>

//Full Form
// Component loads then during initial render map apply on posts=[] then Api call then re-render on posts=[all posts] 
//     ↓
// useEffect runs
//     ↓
// Fetch posts
//     ↓
// State update
//     ↓
// Re-render
//     ↓
// Posts displayed 

//Render = React component ka UI (JSX) ko process karke screen par dikhana.

//useEffect immediately schedule hota hai, but data response later aata hai.
//Isliye first render empty array pe hota hai.
  )
}

export default AllPosts

