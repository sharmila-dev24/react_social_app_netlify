import {useParams,Link} from 'react-router-dom'
import { useContext } from 'react'
import DataContext from './Context/DataContext'
export default function PostPage(){
    const {post,handleDelete}=useContext(DataContext)
    const id=useParams()
    let posts=post.find((i)=>((i.id).toString())===id.id)
   
    return ( 
        <>
         {posts?
        <div key={posts.id} className="rounded-3 p-3 my-2" style={{backgroundColor:"aliceblue"}}>
          <h3>{posts.title}</h3>
          <p>{posts.body}</p>
          <button className="btn btn-danger" onClick={()=>handleDelete(posts.id)}>Delete</button>
          <Link to={`/edit/${posts.id}`}><button className="btn btn-warning">Edit</button></Link>
        </div>:<p>There is no post</p>}
        </>
    )
}