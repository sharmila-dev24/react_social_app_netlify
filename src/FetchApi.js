
import {useState,useEffect} from 'react'

function FetchApi() {
    const URL="https://jsonplaceholder.typicode.com"
    const [reqType,setReqType]=useState('users')
    const [items,setItems]=useState([])
     useEffect(()=>{
         async function apiRequest(){
            const response=await fetch(`${URL}/${reqType}`)
            const items=await response.json()
            setItems(items)
         }
         apiRequest()
     },[reqType])
     return(
      <>
        <button onClick={()=>setReqType("users")}>Users</button>
        <button onClick={()=>setReqType("posts")}>Posts</button>
        <button onClick={()=>setReqType("comments")}>Comments</button>
        <ul>
           {items.map(i=>(
               <li key={i.id}>
                   {JSON.stringify(i)}
               </li>
           ))}
         </ul> 
      </>
     )
}

export default FetchApi;
