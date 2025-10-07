import { createContext } from "react";
import {useState,useEffect} from 'react'

import axios from '../api/axios'
import {useNavigate} from 'react-router-dom'

export const DataContext=createContext({})
 
export function DataProvider({children}){
    const [post,setPost]=useState([])
    const [search,setSearch]=useState("")
    const [title,setTitle]=useState("")
    const [body,setBody]=useState("")
    const [searchResults,setSearchResults]=useState("")
    const [editTitle,setEditTitle]=useState("")
    const [editBody,setEditBody]=useState("")
    const navigate=useNavigate()
    
    useEffect(()=>{
       const filtered_post=post.filter((i)=>(
          (i.title.toLowerCase().includes(search)) || (i.body.toLowerCase().includes(search))
       ))
       
       setSearchResults(filtered_post.reverse())
    },[post,search])
    

    useEffect(()=>{
         const api=async()=>{
          try{
            const response=await axios.get('/post')
            setPost(response.data)
          }
          catch(err){
            console.log(err)
          }
         }
         api()

    },[])

    async function handleEdit(id){
      let fetch_id=Number(id.id)
      const updated_post={id:fetch_id,title:editTitle,body:editBody}
      console.log(updated_post)
      try{
        const a=await axios.put(`/post/${fetch_id.toString()}`,updated_post)
        setPost(post.map((item)=>item.id===id?{...a.data}:item))
        navigate('/home')
      }catch(err){
        console.log(err)
      }
    }
    async function handleSubmit(e){
       e.preventDefault()
       const set_id=post.length?Number(post[post.length-1].id)+1:1
       const add_post={id:set_id,title:title,body:body}
       try{
        const response=await axios.post('/post',add_post)
        setPost([...post,response.data])
        setTitle("")
        setBody("")
       }
       catch(err){
        console.log(err)
       }
    }
    async function handleDelete(id){
       const deleted_post=post.filter((post)=>post.id!==id)
       await axios.delete(`/post/${id}`)
       setPost([...deleted_post])
       navigate('/home')
    }
    const  heading="Sharmila's Diary";
    return(
        <DataContext.Provider value={{
            heading, search,setSearch,searchResults,setSearchResults,post,handleDelete,editTitle,editBody,setEditBody,setEditTitle,handleEdit,title,setTitle,body,setBody,handleSubmit
        }}>
            {children}
        </DataContext.Provider>
    )
}

export default DataContext;